from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.core.dependencies import get_current_user
from app.models.content import ContentPost
from app.models.user import User
from app.schemas.content import (
    ContentPostCreate,
    ContentPostUpdate,
    ContentPostResponse,
)


router = APIRouter(
    prefix="/content",
    tags=["Content Management"],
)


@router.post(
    "",
    response_model=ContentPostResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_content(
    content_data: ContentPostCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    new_content = ContentPost(
        user_id=current_user.id,
        **content_data.model_dump(),
    )

    db.add(new_content)
    db.commit()
    db.refresh(new_content)

    return new_content


@router.get(
    "",
    response_model=list[ContentPostResponse],
)
def get_all_content(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    content = (
        db.query(ContentPost)
        .filter(ContentPost.user_id == current_user.id)
        .order_by(ContentPost.created_at.desc())
        .all()
    )

    return content


@router.get(
    "/{post_id}",
    response_model=ContentPostResponse,
)
def get_content(
    post_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    content = (
        db.query(ContentPost)
        .filter(
            ContentPost.id == post_id,
            ContentPost.user_id == current_user.id,
        )
        .first()
    )

    if content is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Content not found.",
        )

    return content


@router.put(
    "/{post_id}",
    response_model=ContentPostResponse,
)
def update_content(
    post_id: int,
    content_data: ContentPostUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    content = (
        db.query(ContentPost)
        .filter(
            ContentPost.id == post_id,
            ContentPost.user_id == current_user.id,
        )
        .first()
    )

    if content is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Content not found.",
        )

    update_data = content_data.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        setattr(content, field, value)

    db.commit()
    db.refresh(content)

    return content


@router.delete(
    "/{post_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_content(
    post_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    content = (
        db.query(ContentPost)
        .filter(
            ContentPost.id == post_id,
            ContentPost.user_id == current_user.id,
        )
        .first()
    )

    if content is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Content not found.",
        )

    db.delete(content)
    db.commit()

    return None