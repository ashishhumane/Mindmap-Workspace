from sqlalchemy import CheckConstraint, ForeignKey, Index, Integer, Text, UniqueConstraint, text
from sqlalchemy.orm import Mapped, mapped_column

from app.db.database import Base


class Document(Base):
    __tablename__ = "documents"
    __table_args__ = (
        CheckConstraint("class_level IN (9, 10)"),
        CheckConstraint("is_shared IN (0, 1)"),
        UniqueConstraint("teacher_id", "sha256"),
        Index("ix_documents_teacher_id", "teacher_id"),
        Index("ix_documents_is_shared", "is_shared"),
        {"sqlite_autoincrement": True},
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    teacher_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    title: Mapped[str] = mapped_column(Text)
    class_level: Mapped[int]
    subject: Mapped[str] = mapped_column(Text)
    original_filename: Mapped[str] = mapped_column(Text)
    stored_path: Mapped[str] = mapped_column(Text)
    mime_type: Mapped[str | None] = mapped_column(Text)
    size_bytes: Mapped[int | None]
    sha256: Mapped[str] = mapped_column(Text)
    custom_instructions: Mapped[str | None] = mapped_column(Text)
    is_shared: Mapped[int] = mapped_column(server_default=text("0"))
    created_at: Mapped[str] = mapped_column(Text, server_default=text("(datetime('now'))"))


class Mindmap(Base):
    __tablename__ = "mindmaps"
    __table_args__ = (
        CheckConstraint("audience IN ('TEACHER', 'STUDENT')"),
        CheckConstraint("status IN ('pending', 'running', 'done', 'failed')"),
        UniqueConstraint("document_id", "audience", "version"),
        {"sqlite_autoincrement": True},
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    document_id: Mapped[int] = mapped_column(ForeignKey("documents.id", ondelete="CASCADE"))
    audience: Mapped[str] = mapped_column(Text)
    version: Mapped[int] = mapped_column(server_default=text("1"))
    status: Mapped[str] = mapped_column(Text, server_default=text("'pending'"))
    tree_json: Mapped[str | None] = mapped_column(Text)
    error: Mapped[str | None] = mapped_column(Text)
    model: Mapped[str | None] = mapped_column(Text)
    prompt_version: Mapped[str | None] = mapped_column(Text)
    created_at: Mapped[str] = mapped_column(Text, server_default=text("(datetime('now'))"))


Index("ix_mindmaps_lookup", Mindmap.document_id, Mindmap.audience, Mindmap.status, Mindmap.version.desc())


class StudentBookmark(Base):
    __tablename__ = "student_bookmarks"

    student_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    mindmap_id: Mapped[int] = mapped_column(ForeignKey("mindmaps.id", ondelete="CASCADE"), primary_key=True)
    node_id: Mapped[str] = mapped_column(Text, primary_key=True)
    title: Mapped[str] = mapped_column(Text)
    created_at: Mapped[str] = mapped_column(Text, server_default=text("(datetime('now'))"))
