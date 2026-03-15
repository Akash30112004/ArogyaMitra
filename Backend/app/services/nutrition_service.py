import json
from typing import Any

from sqlalchemy.ext.asyncio import AsyncSession

from app.agents.nutrition_agent import generate_meal_plan
from app.models.meal_plan import MealPlan


class NutritionService:
    @staticmethod
    async def create_plan(
        db: AsyncSession,
        user_id: int,
        calories: int,
        diet: str,
        allergies: list[str],
    ) -> list[dict[str, Any]]:
        plan = await generate_meal_plan(calories, diet, allergies)

        db_plan = MealPlan(user_id=user_id, plan_json=json.dumps(plan))
        db.add(db_plan)
        await db.commit()

        return plan
