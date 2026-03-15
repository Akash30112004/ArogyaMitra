from pydantic import BaseModel, ConfigDict


class HealthProfileBase(BaseModel):
    age: int | None = None
    gender: str | None = None
    height: str | None = None
    weight: str | None = None
    fitness_goal: str | None = None
    allergies: str | None = None
    medical_conditions: str | None = None
    dietary_preference: str | None = None
    workout_location: str | None = None
    workout_time: str | None = None


class HealthProfileCreate(HealthProfileBase):
    pass


class HealthProfileUpdate(HealthProfileBase):
    pass


class HealthProfileResponse(HealthProfileBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
