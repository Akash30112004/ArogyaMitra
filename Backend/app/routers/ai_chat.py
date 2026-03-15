from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.agents.aromi_agent import aromi_chat
from app.models.user import User
from app.utils.security import get_current_user

router = APIRouter()


class AICoachRequest(BaseModel):
    message: str


class AICoachResponse(BaseModel):
    reply: str
    mode_hint: str | None = None


@router.post("/ai-coach-chat", response_model=AICoachResponse)
async def ai_coach_chat(payload: AICoachRequest, current_user: User = Depends(get_current_user)):
    message_lower = payload.message.lower()
    mode_hint = None
    if "travel" in message_lower:
        mode_hint = "travel"
    elif "injury" in message_lower:
        mode_hint = "injury"
    elif "low time" in message_lower or "short on time" in message_lower:
        mode_hint = "low-time"

    reply = await aromi_chat(payload.message)
    return AICoachResponse(reply=reply, mode_hint=mode_hint)
