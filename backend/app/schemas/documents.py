from typing import Literal

from pydantic import BaseModel, ConfigDict


class DocumentCreate(BaseModel):
    title: str
    class_level: Literal[9, 10]
    subject: str
    custom_instructions: str | None = None


class DocumentFileInfo(BaseModel):
    original_filename: str
    stored_path: str
    mime_type: str | None = None
    size_bytes: int | None = None
    sha256: str


class StudentDocumentOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    class_level: Literal[9, 10]
    subject: str


class DocumentOut(StudentDocumentOut):
    teacher_id: int
    original_filename: str
    mime_type: str | None
    size_bytes: int | None
    sha256: str
    custom_instructions: str | None
    is_shared: bool
    created_at: str
