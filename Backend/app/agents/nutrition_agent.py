import json
import logging
from typing import Any

import httpx

from app.utils.config import settings

logger = logging.getLogger(__name__)


async def _call_groq(system_prompt: str, user_prompt: str) -> str:
    if not settings.groq_api_key:
        raise RuntimeError("GROQ_API_KEY not configured")

    url = f"{settings.groq_base_url}/chat/completions"
    headers = {"Authorization": f"Bearer {settings.groq_api_key}"}
    payload = {
        "model": settings.groq_model,
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ],
        "temperature": 0.3,
    }

    async with httpx.AsyncClient(timeout=settings.request_timeout_seconds) as client:
        response = await client.post(url, json=payload, headers=headers)
        response.raise_for_status()
        data = response.json()
        return data["choices"][0]["message"]["content"]


async def generate_meal_plan(calories: int, diet: str, allergies: list[str]) -> list[dict[str, Any]]:
    system_prompt = (
        "You are a nutritionist. Respond with ONLY valid JSON. "
        "Return an array of 7 objects for Monday-Sunday. "
        "Each object must have: day, breakfast, lunch, dinner, snacks, calories (int), "
        "macros (object with protein, carbs, fat)."
    )
    user_prompt = (
        f"Calories target: {calories}. Diet: {diet}. Allergies: {', '.join(allergies) or 'none'}. "
        "Provide an Indian meal plan with realistic foods."
    )

    try:
        content = await _call_groq(system_prompt, user_prompt)
        plan = json.loads(content)
        if not isinstance(plan, list) or len(plan) != 7:
            raise ValueError("Invalid plan format")
        return plan
    except Exception:
        logger.exception("Groq meal plan generation failed, using fallback")
        return _fallback_meal_plan(calories)


def _fallback_meal_plan(calories: int) -> list[dict[str, Any]]:
    days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    return [
        {
            "day": day,
            "breakfast": "Poha with vegetables",
            "lunch": "Dal, brown rice, mixed sabzi",
            "dinner": "Roti, paneer curry, salad",
            "snacks": "Sprouts chaat",
            "calories": calories,
            "macros": {"protein": 90.0, "carbs": 220.0, "fat": 55.0},
        }
        for day in days
    ]
