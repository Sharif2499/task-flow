from enum import Enum
from pydantic import BaseModel, Field


class CompletionStatus(str, Enum):

    pending = "pending"

    completed = "completed"


class TaskCreate(BaseModel):

    title: str = Field(
        ...,
        min_length=1,
        max_length=255
    )

    description: str | None = None

    completion: CompletionStatus = CompletionStatus.pending