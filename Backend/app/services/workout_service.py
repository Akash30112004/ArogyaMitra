import json
from typing import Any

from sqlalchemy.ext.asyncio import AsyncSession

from app.agents.workout_agent import generate_workout_plan
from app.models.workout_plan import WorkoutPlan
from app.services.adaptive_service import AdaptivePlanService


class WorkoutService:
    @staticmethod
    async def create_plan(
        db: AsyncSession,
        user_id: int,
        goal: str,
        location: str,
        available_time: str,
        mode: str | None = None,
        injured_body_parts: list[str] | None = None,
    ) -> list[dict[str, Any]]:
        plan = await generate_workout_plan(goal, location, available_time)

        if mode:
            mode_lower = mode.lower()
            if "travel" in mode_lower:
                plan = AdaptivePlanService.apply_travel_mode(plan)
            if "injury" in mode_lower and injured_body_parts:
                plan = AdaptivePlanService.apply_injury_mode(plan, injured_body_parts)
            if "low" in mode_lower:
                plan = AdaptivePlanService.apply_low_time_mode(plan)

        db_plan = WorkoutPlan(user_id=user_id, plan_json=json.dumps(plan))
        db.add(db_plan)
        await db.commit()

        return plan
