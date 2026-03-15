from pydantic import BaseModel, ConfigDict


class WorkoutGenerateRequest(BaseModel):
    goal: str
    location: str
    available_time: str
    mode: str | None = None
    injured_body_parts: list[str] | None = None


class WorkoutPlanDay(BaseModel):
    day: str
    warmup: list[str]
    exercises: list[str]
    rest_time: str
    youtube_links: list[str]
    tips: str


class WorkoutPlanResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    plan: list[WorkoutPlanDay]
