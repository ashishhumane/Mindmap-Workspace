from hashlib import sha256
from io import BytesIO
from pathlib import Path
from secrets import token_hex
from typing import Literal
from zipfile import BadZipFile, ZipFile

from fastapi import APIRouter, Depends, File, Form, HTTPException, Response, UploadFile
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.config import settings
from app.db.database import get_db
from app.dependencies.auth_dependencies import require_teacher
from app.models.content import Document
from app.repositories.documents import create_document, set_shared
from app.schemas.auth_schema import AuthenticatedUser
from app.schemas.documents import DocumentCreate, DocumentFileInfo, DocumentOut


router = APIRouter()
MAX_UPLOAD_BYTES = 10 * 1024 * 1024


class DocumentSharing(BaseModel):
    is_shared: bool


@router.patch("/documents/{document_id}/sharing", status_code=204)
def update_document_sharing(
    document_id: int,
    data: DocumentSharing,
    teacher: AuthenticatedUser = Depends(require_teacher),
    db: Session = Depends(get_db),
) -> Response:
    if not set_shared(db, document_id, teacher.id, data.is_shared):
        raise HTTPException(status_code=404, detail="Document not found")
    return Response(status_code=204)


MIME_TYPES = {
    ".pdf": "application/pdf",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ".txt": "text/plain",
}


def matches_format(data: bytes, suffix: str) -> bool:
    if suffix == ".pdf":
        return data.startswith(b"%PDF-")
    if suffix == ".docx":
        try:
            with ZipFile(BytesIO(data)) as archive:
                return {"[Content_Types].xml", "word/document.xml"}.issubset(archive.namelist())
        except BadZipFile:
            return False
    return b"\x00" not in data


@router.post("/documents", response_model=DocumentOut, status_code=201)
def upload_document(
    file: UploadFile = File(...),
    title: str = Form(..., min_length=1, max_length=200),
    class_level: Literal["9", "10"] = Form(...),
    subject: str = Form(..., min_length=1, max_length=100),
    custom_instructions: str = Form(..., min_length=1, max_length=16000),
    teacher: AuthenticatedUser = Depends(require_teacher),
    db: Session = Depends(get_db),
) -> DocumentOut:
    title, subject, custom_instructions = title.strip(), subject.strip(), custom_instructions.strip()
    if not all((title, subject, custom_instructions)):
        raise HTTPException(status_code=422, detail="Title, subject, and instructions are required")

    filename = (file.filename or "").replace("\\", "/").rsplit("/", 1)[-1]
    suffix = Path(filename).suffix.lower()
    if suffix not in MIME_TYPES:
        raise HTTPException(status_code=415, detail="Upload a PDF, DOCX, or TXT file")
    if file.size is not None and file.size > MAX_UPLOAD_BYTES:
        raise HTTPException(status_code=413, detail="File exceeds the 10 MiB limit")
    data = file.file.read(MAX_UPLOAD_BYTES + 1)
    if len(data) > MAX_UPLOAD_BYTES:
        raise HTTPException(status_code=413, detail="File exceeds the 10 MiB limit")
    if not data:
        raise HTTPException(status_code=422, detail="Uploaded file is empty")
    if not matches_format(data, suffix):
        raise HTTPException(status_code=415, detail="File content does not match its extension")

    directory = settings.DOCUMENT_UPLOAD_DIR.resolve()
    directory.mkdir(parents=True, exist_ok=True)
    stored_path = directory / (token_hex(16) + suffix)
    digest = sha256(data).hexdigest()
    document = DocumentCreate(
        title=title, class_level=9 if class_level == "9" else 10,
        subject=subject, custom_instructions=custom_instructions,
    )
    file_info = DocumentFileInfo(
        original_filename=filename, stored_path=str(stored_path), mime_type=MIME_TYPES[suffix],
        size_bytes=len(data), sha256=digest,
    )
    destination = stored_path.open("xb")
    try:
        with destination:
            destination.write(data)
        document_id = create_document(db, teacher.id, document, file_info)
    except IntegrityError as exc:
        stored_path.unlink(missing_ok=True)
        db.rollback()
        duplicate = db.scalar(select(Document.id).where(
            Document.teacher_id == teacher.id, Document.sha256 == digest,
        ))
        if duplicate is not None:
            raise HTTPException(status_code=409, detail="You have already uploaded this document") from exc
        raise
    except Exception:
        stored_path.unlink(missing_ok=True)
        raise

    saved = db.get(Document, document_id)
    return DocumentOut.model_validate(saved)
