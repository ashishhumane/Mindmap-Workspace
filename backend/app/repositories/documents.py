from sqlalchemy import select, update
from sqlalchemy.orm import Session

from app.models.content import Document
from app.schemas.documents import DocumentCreate, DocumentFileInfo, DocumentOut, StudentDocumentOut


def create_document(db: Session, teacher_id: int, data: DocumentCreate, file_info: DocumentFileInfo) -> int:
    document = Document(teacher_id=teacher_id, **data.model_dump(), **file_info.model_dump())
    db.add(document)
    db.flush()
    document_id = document.id
    db.commit()
    return document_id


def get_document(db: Session, document_id: int) -> DocumentOut | None:
    document = db.get(Document, document_id)
    return DocumentOut.model_validate(document) if document is not None else None


def list_documents_for_teacher(db: Session, teacher_id: int) -> list[DocumentOut]:
    query = select(Document).where(Document.teacher_id == teacher_id).order_by(Document.id.desc())
    return [DocumentOut.model_validate(row) for row in db.scalars(query)]


def set_shared(db: Session, document_id: int, teacher_id: int, is_shared: bool) -> bool:
    query = (
        update(Document)
        .where(Document.id == document_id, Document.teacher_id == teacher_id)
        .values(is_shared=int(is_shared))
    )
    result = db.execute(query)
    db.commit()
    return result.rowcount == 1


def list_shared_documents(db: Session) -> list[StudentDocumentOut]:
    query = (
        select(Document.id, Document.title, Document.class_level, Document.subject)
        .where(Document.is_shared == 1)
        .order_by(Document.id.desc())
    )
    return [StudentDocumentOut.model_validate(row) for row in db.execute(query).mappings()]
