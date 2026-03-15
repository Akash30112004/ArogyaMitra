from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.db import get_db
from app.models.user import User
from app.schemas.meal_schema import MealPlanGenerateRequest, MealPlanResponse
from app.services.nutrition_service import NutritionService
from app.utils.security import get_current_user

router = APIRouter()


@router.post("/generate-meal-plan", response_model=MealPlanResponse)
async def generate_meal_plan(
    payload: MealPlanGenerateRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    plan = await NutritionService.create_plan(
        db=db,
        user_id=current_user.id,
        calories=payload.calories,
        diet=payload.diet,
        allergies=payload.allergies,
    )
    return {"plan": plan}
