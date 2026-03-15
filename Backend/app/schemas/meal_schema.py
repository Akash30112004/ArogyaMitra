from pydantic import BaseModel, ConfigDict


class MealPlanGenerateRequest(BaseModel):
    calories: int
    diet: str
    allergies: list[str] = []


class MealDayPlan(BaseModel):
    day: str
    breakfast: str
    lunch: str
    dinner: str
    snacks: str
    calories: int
    macros: dict[str, float]


class MealPlanResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    plan: list[MealDayPlan]
