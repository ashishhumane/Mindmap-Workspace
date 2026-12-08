from typing import Literal, Self

from pydantic import BaseModel, Field, model_validator

Audience = Literal["TEACHER", "STUDENT"]
MindmapStatus = Literal["pending", "running", "done", "failed"]


class MindmapNode(BaseModel):
    id: str
    title: str = Field(min_length=1, max_length=80)
    summary: str = ""
    kind: str | None = None
    children: list["MindmapNode"] = Field(default_factory=list)

    @model_validator(mode="after")
    def validate_tree(self) -> Self:
        seen: set[str] = set()
        stack = [(self, 1)]
        while stack:
            node, depth = stack.pop()
            if depth > 6:
                raise ValueError("Mind maps may have at most 6 levels")
            if node.id in seen:
                raise ValueError("Node IDs must be unique")
            seen.add(node.id)
            if len(seen) > 300:
                raise ValueError("Mind maps may have at most 300 nodes")
            stack.extend((child, depth + 1) for child in node.children)
        return self


class MindmapOut(BaseModel):
    id: int
    document_id: int
    audience: Audience
    version: int
    status: MindmapStatus
    tree: MindmapNode | None
    error: str | None
    model: str | None
    created_at: str
