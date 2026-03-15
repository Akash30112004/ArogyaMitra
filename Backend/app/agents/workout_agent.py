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


async def generate_workout_plan(goal: str, location: str, available_time: str) -> list[dict[str, Any]]:
    system_prompt = (
        "You are a fitness coach. Respond with ONLY valid JSON. "
        "Return an array of 7 objects for Monday-Sunday. "
        "Each object must have: day, warmup (array), exercises (array), rest_time (string), "
        "youtube_links (array), tips (string)."
    )
    user_prompt = (
        f"Goal: {goal}. Location: {location}. Available time: {available_time}. "
        "Provide a safe plan for a general adult audience."
    )

    try:
        content = await _call_groq(system_prompt, user_prompt)
        plan = json.loads(content)
        if not isinstance(plan, list) or len(plan) != 7:
            raise ValueError("Invalid plan format")
        return plan
    except Exception as exc:
        logger.exception("Groq workout generation failed, using fallback")
        return _fallback_workout_plan(goal)


def _fallback_workout_plan(goal: str) -> list[dict[str, Any]]:
    days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    return [
        {
            "day": day,
            "warmup": ["5 min brisk walk", "dynamic stretches"],
            "exercises": [
                "Bodyweight squats 3x12",
                "Push-ups 3x10",
                "Lunges 3x10 each side",
                "Plank 3x30s",
            ],
            "rest_time": "45-60 seconds",
            "youtube_links": [],
            "tips": f"Focus on {goal} with steady progression and good form.",
        }
        for day in days
    ]
