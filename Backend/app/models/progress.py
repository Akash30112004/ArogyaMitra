from datetime import datetime

from sqlalchemy import Column, DateTime, ForeignKey, Integer, Boolean, Float
from sqlalchemy.orm import relationship

from app.database.base import Base


class Progress(Base):
    __tablename__ = "progress"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    weight = Column(Float, nullable=True)
    calories_burned = Column(Float, nullable=True)
    workout_completed = Column(Boolean, default=False, nullable=False)
    streaks = Column(Integer, default=0, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    user = relationship("User", back_populates="progress_entries")
