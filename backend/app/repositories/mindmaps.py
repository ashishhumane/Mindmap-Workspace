from sqlalchemy import Select, select, text, update
from sqlalchemy.orm import Session

from app.models.content import Document, Mindmap
from app.schemas.mindmaps import Audience, MindmapNode, MindmapOut, MindmapStatus


def create_mindmap_row(
    db: Session, document_id: int, audience: Audience,
    model: str | None = None, prompt_version: str | None = None,
) -> int:
    # Allocate the version and insert it in the same SQLite write statement.
    query = text("""
        INSERT INTO mindmaps (document_id, audience, version, model, prompt_version)
        SELECT :document_id, :audience, COALESCE(MAX(version), 0) + 1, :model, :prompt_version
        FROM mindmaps WHERE document_id = :document_id AND audience = :audience
        RETURNING version
    """)
    version = db.execute(query, {
        "document_id": document_id, "audience": audience,
        "model": model, "prompt_version": prompt_version,
    }).scalar_one()
    db.commit()
    return version


def save_mindmap_result(
    db: Session, mindmap_id: int, tree: MindmapNode, status: MindmapStatus = "done",
) -> None:
    tree_json = MindmapNode.model_validate(tree.model_dump()).model_dump_json()
    db.execute(
        update(Mindmap).where(Mindmap.id == mindmap_id)
        .values(tree_json=tree_json, status=status, error=None)
    )
    db.commit()


def mark_mindmap_failed(db: Session, mindmap_id: int, error: str) -> None:
    db.execute(
        update(Mindmap).where(Mindmap.id == mindmap_id)
        .values(status="failed", tree_json=None, error=error)
    )
    db.commit()


def _latest(db: Session, query: Select[tuple[Mindmap]]) -> MindmapOut | None:
    row = db.scalar(query.order_by(Mindmap.version.desc()).limit(1))
    if row is None:
        return None
    return MindmapOut(
        id=row.id, document_id=row.document_id, audience=row.audience, version=row.version,
        status=row.status,
        tree=MindmapNode.model_validate_json(row.tree_json) if row.tree_json is not None else None,
        error=row.error, model=row.model, created_at=row.created_at,
    )


def get_latest_mindmap(
    db: Session, document_id: int, audience: Audience, only_done: bool = True,
) -> MindmapOut | None:
    query = select(Mindmap).where(Mindmap.document_id == document_id, Mindmap.audience == audience)
    if only_done:
        query = query.where(Mindmap.status == "done")
    return _latest(db, query)


def get_student_mindmap(db: Session, document_id: int) -> MindmapOut | None:
    query = (
        select(Mindmap).join(Document, Mindmap.document_id == Document.id)
        .where(
            Document.id == document_id, Document.is_shared == 1,
            Mindmap.audience == "STUDENT", Mindmap.status == "done",
        )
    )
    return _latest(db, query)
