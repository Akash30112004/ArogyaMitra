from datetime import datetime

from sqlalchemy import Column, DateTime, ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from app.database.base import Base


class HealthProfile(Base):
    __tablename__ = "health_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)

    age = Column(Integer, nullable=True)
    gender = Column(String(50), nullable=True)
    height = Column(String(50), nullable=True)
    weight = Column(String(50), nullable=True)
    fitness_goal = Column(String(255), nullable=True)
    allergies = Column(String(255), nullable=True)
    medical_conditions = Column(String(255), nullable=True)
    dietary_preference = Column(String(255), nullable=True)
    workout_location = Column(String(255), nullable=True)
    workout_time = Column(String(255), nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    user = relationship("User", back_populates="health_profile")
