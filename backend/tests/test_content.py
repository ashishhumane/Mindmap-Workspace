from collections.abc import Iterator
from pathlib import Path

import pytest
from pydantic import ValidationError
from sqlalchemy import create_engine, delete, event, func, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.db.database import Base, enable_foreign_keys
from app.models.content import Document, Mindmap
from app.models.user import User
from app.repositories.documents import create_document, get_document, list_shared_documents, set_shared
from app.repositories.mindmaps import (
    create_mindmap_row, get_latest_mindmap, get_student_mindmap, save_mindmap_result,
)
from app.schemas.documents import DocumentCreate, DocumentFileInfo
from app.schemas.mindmaps import MindmapNode


@pytest.fixture
def db(tmp_path: Path) -> Iterator[Session]:
    engine = create_engine(f"sqlite:///{(tmp_path / 'content.db').as_posix()}")
    event.listen(engine, "connect", enable_foreign_keys)
    try:
        Base.metadata.create_all(engine)
        Base.metadata.create_all(engine)
        with Session(engine) as session:
            session.add_all([
                User(id=1, name="Teacher", email="teacher@example.com"),
                User(id=2, name="Other teacher", email="other@example.com"),
            ])
            session.commit()
            yield session
    finally:
        engine.dispose()


@pytest.fixture
def document_id(db: Session) -> int:
    return create_document(
        db, 1, DocumentCreate(title="Light", class_level=10, subject="Science", custom_instructions="Private"),
        DocumentFileInfo(original_filename="lesson.txt", stored_path="private/lesson.txt", sha256="demo"),
    )


@pytest.mark.parametrize("grade", [8, 11])
def test_invalid_grade(db: Session, grade: int) -> None:
    with pytest.raises(ValidationError):
        DocumentCreate(title="Light", class_level=grade, subject="Science")
    db.add(Document(
        teacher_id=1, title="Light", class_level=grade, subject="Science",
        original_filename="lesson.txt", stored_path="private", sha256="demo",
    ))
    with pytest.raises(IntegrityError):
        db.commit()


def test_invalid_audience(db: Session, document_id: int) -> None:
    with pytest.raises(IntegrityError):
        create_mindmap_row(db, document_id, "ADMIN")


def test_versions_and_cascade(db: Session, document_id: int) -> None:
    assert create_mindmap_row(db, document_id, "TEACHER") == 1
    assert create_mindmap_row(db, document_id, "STUDENT") == 1
    assert create_mindmap_row(db, document_id, "TEACHER") == 2
    db.execute(delete(Document).where(Document.id == document_id))
    db.commit()
    assert db.scalar(select(func.count()).select_from(Mindmap)) == 0


def test_tree_constraints() -> None:
    with pytest.raises(ValidationError, match="unique"):
        MindmapNode(id="root", title="Root", children=[MindmapNode(id="root", title="Child")])
    node = MindmapNode(id="0", title="Leaf")
    for index in range(1, 6):
        node = MindmapNode(id=str(index), title="Parent", children=[node])
    with pytest.raises(ValidationError, match="6 levels"):
        MindmapNode(id="extra", title="Parent", children=[node])
    with pytest.raises(ValidationError, match="300 nodes"):
        MindmapNode(id="root", title="Root", children=[
            MindmapNode(id=str(index), title="Leaf") for index in range(300)
        ])


def test_sharing_and_student_projection(db: Session, document_id: int) -> None:
    assert not set_shared(db, document_id, 2, True)
    document = get_document(db, document_id)
    assert document is not None and not document.is_shared
    assert list_shared_documents(db) == []
    assert get_student_mindmap(db, document_id) is None
    tree = MindmapNode(id="root", title="Light")

    create_mindmap_row(db, document_id, "TEACHER")
    teacher = get_latest_mindmap(db, document_id, "TEACHER", only_done=False)
    assert teacher is not None
    save_mindmap_result(db, teacher.id, tree)
    assert set_shared(db, document_id, 1, True)
    assert get_student_mindmap(db, document_id) is None
    assert list_shared_documents(db)[0].model_dump() == {
        "id": document_id, "title": "Light", "class_level": 10, "subject": "Science",
    }

    create_mindmap_row(db, document_id, "STUDENT")
    student = get_latest_mindmap(db, document_id, "STUDENT", only_done=False)
    assert student is not None and get_student_mindmap(db, document_id) is None
    save_mindmap_result(db, student.id, tree)
    create_mindmap_row(db, document_id, "STUDENT")
    latest = get_student_mindmap(db, document_id)
    assert latest is not None and latest.id == student.id and latest.tree == tree
    assert set_shared(db, document_id, 1, False)
    assert get_student_mindmap(db, document_id) is None
