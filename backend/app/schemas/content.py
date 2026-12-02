from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class ContentPostCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    description: str | None = None

    platform: str = Field(min_length=1, max_length=50)

    status: Literal["Draft", "Scheduled", "Published"] = "Draft"

    content_type: str = Field(min_length=1, max_length=50)

    scheduled_at: datetime | None = None
    published_at: datetime | None = None

    media_url: str | None = None
    thumbnail_url: str | None = None


class ContentPostUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=255)
    description: str | None = None

    platform: str | None = Field(default=None, min_length=1, max_length=50)

    status: Literal["Draft", "Scheduled", "Published"] | None = None

    content_type: str | None = Field(default=None, min_length=1, max_length=50)

    scheduled_at: datetime | None = None
    published_at: datetime | None = None

    media_url: str | None = None
    thumbnail_url: str | None = None


class ContentPostResponse(BaseModel):
    id: int
    user_id: int
    title: str
    description: str | None
    platform: str
    status: str
    content_type: str
    scheduled_at: datetime | None
    published_at: datetime | None
    media_url: str | None
    thumbnail_url: str | None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)