from pydantic import BaseModel, Field

from app.schemas.documents import StudentDocumentOut
from app.schemas.mindmaps import MindmapNode


class StudentMapCard(StudentDocumentOut):
    mindmap_id: int
    version: int
    created_at: str


class StudentMapDetail(StudentMapCard):
    tree: MindmapNode


class BookmarkCreate(BaseModel):
    node_id: str = Field(min_length=1)


class StudentBookmarkOut(StudentMapCard):
    node_id: str
    node_title: str
    bookmarked_at: str


class StudentDashboard(BaseModel):
    chapters_available: int
    mind_maps_available: int
    bookmarked_concepts: int
    shared_pdfs_available: int
    recent_mind_maps: list[StudentMapCard]
    top_bookmarked_topics: list[StudentBookmarkOut]
