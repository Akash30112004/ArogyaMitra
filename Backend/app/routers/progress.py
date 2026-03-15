from fastapi import APIRouter, Depends
from pydantic import BaseModel, ConfigDict
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.db import get_db
from app.models.progress import Progress
from app.models.user import User
from app.utils.security import get_current_user

router = APIRouter()


class ProgressCreate(BaseModel):
    weight: float | None = None
    calories_burned: float | None = None
    workout_completed: bool = False
    streaks: int = 0


class ProgressResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    weight: float | None = None
    calories_burned: float | None = None
    workout_completed: bool
    streaks: int


@router.post("/progress", response_model=ProgressResponse)
async def create_progress(
    payload: ProgressCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    entry = Progress(user_id=current_user.id, **payload.model_dump())
    db.add(entry)
    await db.commit()
    await db.refresh(entry)
    return entry


@router.get("/progress", response_model=list[ProgressResponse])
async def list_progress(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(select(Progress).where(Progress.user_id == current_user.id))
    return result.scalars().all()
