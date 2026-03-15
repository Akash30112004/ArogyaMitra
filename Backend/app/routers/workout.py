from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.db import get_db
from app.models.user import User
from app.schemas.workout_schema import WorkoutGenerateRequest, WorkoutPlanResponse
from app.services.workout_service import WorkoutService
from app.utils.security import get_current_user

router = APIRouter()


@router.post("/generate-workout", response_model=WorkoutPlanResponse)
async def generate_workout(
    payload: WorkoutGenerateRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    plan = await WorkoutService.create_plan(
        db=db,
        user_id=current_user.id,
        goal=payload.goal,
        location=payload.location,
        available_time=payload.available_time,
        mode=payload.mode,
        injured_body_parts=payload.injured_body_parts,
    )
    return {"plan": plan}
