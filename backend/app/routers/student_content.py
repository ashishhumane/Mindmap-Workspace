from pathlib import Path
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query, Response
from fastapi.responses import FileResponse
from sqlalchemy import delete, func, or_, select
from sqlalchemy.dialects.sqlite import insert
from sqlalchemy.orm import Session, aliased

from app.core.config import settings
from app.db.database import get_db
from app.dependencies.auth_dependencies import require_student
from app.models.content import Document, Mindmap, StudentBookmark
from app.schemas.auth_schema import AuthenticatedUser
from app.schemas.documents import StudentDocumentOut
from app.schemas.mindmaps import MindmapNode
from app.schemas.student_content import (
    BookmarkCreate, StudentBookmarkOut, StudentDashboard, StudentMapCard, StudentMapDetail,
)


router = APIRouter(dependencies=[Depends(require_student)])
Database = Annotated[Session, Depends(get_db)]
Student = Annotated[AuthenticatedUser, Depends(require_student)]
PDF_MIME = "application/pdf"
shared_documents = select(Document).where(Document.is_shared == 1)
version_candidate = aliased(Mindmap)
latest_version = select(func.max(version_candidate.version)).where(
    version_candidate.document_id == Document.id,
    version_candidate.audience == "STUDENT",
    version_candidate.status == "done",
    version_candidate.tree_json.is_not(None),
).correlate(Document).scalar_subquery()
map_cards = (
    select(
        Document.id, Document.title, Document.subject, Document.class_level,
        Mindmap.id.label("mindmap_id"), Mindmap.version, Mindmap.created_at,
    )
    .join(Mindmap, Mindmap.document_id == Document.id)
    .where(Document.is_shared == 1, Mindmap.audience == "STUDENT", Mindmap.version == latest_version)
)


def bookmarks_for(student_id: int):
    return map_cards.join(StudentBookmark, StudentBookmark.mindmap_id == Mindmap.id).where(
        StudentBookmark.student_id == student_id,
    ).add_columns(
        StudentBookmark.node_id, StudentBookmark.title.label("node_title"),
        StudentBookmark.created_at.label("bookmarked_at"),
    )


def map_detail(db: Session, document_id: int) -> StudentMapDetail:
    row = db.execute(
        map_cards.add_columns(Mindmap.tree_json).where(Document.id == document_id)
    ).mappings().one_or_none()
    if row is None:
        raise HTTPException(status_code=404, detail="Student mind map not available")
    return StudentMapDetail.model_validate({
        **row, "tree": MindmapNode.model_validate_json(row["tree_json"]),
    })


def tree_nodes(tree: MindmapNode):
    yield tree
    for child in tree.children:
        yield from tree_nodes(child)


@router.get("/dashboard")
def dashboard(student: Student, db: Database) -> StudentDashboard:
    chapters = select(
        Document.class_level, func.lower(Document.subject), func.lower(Document.title),
    ).where(Document.is_shared == 1).distinct()
    bookmarks = bookmarks_for(student.id)
    return StudentDashboard(
        chapters_available=db.scalar(select(func.count()).select_from(chapters.subquery())) or 0,
        mind_maps_available=db.scalar(select(func.count()).select_from(map_cards.subquery())) or 0,
        bookmarked_concepts=db.scalar(select(func.count()).select_from(bookmarks.subquery())) or 0,
        shared_pdfs_available=db.scalar(select(func.count()).select_from(Document).where(
            Document.is_shared == 1, Document.mime_type == PDF_MIME,
        )) or 0,
        recent_mind_maps=[
            StudentMapCard.model_validate(row) for row in db.execute(
                map_cards.order_by(Mindmap.created_at.desc(), Mindmap.id.desc()).limit(3)
            ).mappings()
        ],
        top_bookmarked_topics=[
            StudentBookmarkOut.model_validate(row) for row in db.execute(
                bookmarks.order_by(StudentBookmark.created_at.desc(), StudentBookmark.mindmap_id.desc(),
                                   StudentBookmark.node_id).limit(3)
            ).mappings()
        ],
    )


@router.get("/documents")
def list_documents(
    db: Database, pdf_only: bool = False, limit: Annotated[int, Query(ge=1, le=100)] = 50,
    offset: Annotated[int, Query(ge=0)] = 0,
) -> list[StudentDocumentOut]:
    query = shared_documents
    if pdf_only:
        query = query.where(Document.mime_type == PDF_MIME)
    return [StudentDocumentOut.model_validate(row) for row in db.scalars(
        query.order_by(Document.id.desc()).offset(offset).limit(limit)
    )]


@router.get("/documents/{document_id}/pdf")
def open_pdf(document_id: int, db: Database) -> FileResponse:
    document = db.scalar(shared_documents.where(Document.id == document_id, Document.mime_type == PDF_MIME))
    if document is None:
        raise HTTPException(status_code=404, detail="Shared PDF not found")
    path = Path(document.stored_path).resolve()
    if not path.is_relative_to(settings.DOCUMENT_UPLOAD_DIR.resolve()) or not path.is_file():
        raise HTTPException(status_code=404, detail="Shared PDF file not found")
    return FileResponse(
        path, media_type=PDF_MIME, filename=document.original_filename, content_disposition_type="inline",
        headers={"Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff"},
    )


@router.get("/mindmaps")
def list_mindmaps(
    db: Database, limit: Annotated[int, Query(ge=1, le=100)] = 50,
    offset: Annotated[int, Query(ge=0)] = 0,
) -> list[StudentMapCard]:
    return [StudentMapCard.model_validate(row) for row in db.execute(
        map_cards.order_by(Mindmap.created_at.desc(), Mindmap.id.desc()).offset(offset).limit(limit)
    ).mappings()]


@router.get("/documents/{document_id}/mindmap")
def read_mindmap(document_id: int, db: Database) -> StudentMapDetail:
    return map_detail(db, document_id)


@router.get("/bookmarks")
def list_bookmarks(
    student: Student, db: Database, limit: Annotated[int, Query(ge=1, le=100)] = 50,
    offset: Annotated[int, Query(ge=0)] = 0,
) -> list[StudentBookmarkOut]:
    return [StudentBookmarkOut.model_validate(row) for row in db.execute(
        bookmarks_for(student.id).order_by(StudentBookmark.created_at.desc(), StudentBookmark.mindmap_id.desc(),
                                           StudentBookmark.node_id).offset(offset).limit(limit)
    ).mappings()]


@router.post("/documents/{document_id}/bookmarks", status_code=204)
def save_bookmark(document_id: int, data: BookmarkCreate, student: Student, db: Database) -> Response:
    mindmap = map_detail(db, document_id)
    node = next((node for node in tree_nodes(mindmap.tree) if node.id == data.node_id), None)
    if node is None:
        raise HTTPException(status_code=404, detail="Concept not found")
    db.execute(insert(StudentBookmark).values(
        student_id=student.id, mindmap_id=mindmap.mindmap_id, node_id=node.id, title=node.title,
    ).on_conflict_do_nothing())
    db.commit()
    return Response(status_code=204)


@router.delete("/bookmarks/{mindmap_id}", status_code=204)
def remove_bookmark(mindmap_id: int, node_id: str, student: Student, db: Database) -> Response:
    db.execute(delete(StudentBookmark).where(
        StudentBookmark.student_id == student.id, StudentBookmark.mindmap_id == mindmap_id,
        StudentBookmark.node_id == node_id,
    ))
    db.commit()
    return Response(status_code=204)


class SearchResult(StudentDocumentOut):
    node_id: str | None = None
    node_title: str | None = None
    has_mindmap: bool = False
    is_pdf: bool = False


@router.get("/search")
def search(
    db: Database, q: Annotated[str, Query(min_length=1, max_length=100)],
) -> list[SearchResult]:
    term = q.strip()
    if not term:
        return []
    documents = shared_documents.where(or_(
        Document.title.icontains(term, autoescape=True), Document.subject.icontains(term, autoescape=True),
    )).order_by(Document.id.desc()).limit(30)
    results = [
        SearchResult(
            id=document.id, title=document.title, subject=document.subject,
            class_level=document.class_level, is_pdf=document.mime_type == PDF_MIME,
            has_mindmap=version is not None,
        )
        for document, version in db.execute(documents.add_columns(latest_version))
    ]
    folded = term.casefold()
    for row in db.execute(map_cards.add_columns(Mindmap.tree_json).order_by(Mindmap.id.desc())).mappings():
        if len(results) >= 30:
            break
        for node in tree_nodes(MindmapNode.model_validate_json(row["tree_json"])):
            if folded in node.title.casefold() or folded in node.summary.casefold():
                results.append(SearchResult.model_validate({
                    **row, "node_id": node.id, "node_title": node.title, "has_mindmap": True,
                }))
                if len(results) == 30:
                    break
    return results
