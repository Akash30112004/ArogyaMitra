import logging

import httpx

from app.utils.config import settings

logger = logging.getLogger(__name__)


async def aromi_chat(message: str) -> str:
    if not settings.groq_api_key:
        return "GROQ_API_KEY not configured. Please set it to enable AI coaching."

    url = f"{settings.groq_base_url}/chat/completions"
    headers = {"Authorization": f"Bearer {settings.groq_api_key}"}
    system_prompt = (
        "You are AROMI, an AI wellness coach for ArogyaMitra. "
        "Provide concise, actionable wellness guidance and adapt workout plans when needed."
    )
    payload = {
        "model": settings.groq_model,
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": message},
        ],
        "temperature": 0.4,
    }

    try:
        async with httpx.AsyncClient(timeout=settings.request_timeout_seconds) as client:
            response = await client.post(url, json=payload, headers=headers)
            response.raise_for_status()
            data = response.json()
            return data["choices"][0]["message"]["content"]
    except Exception:
        logger.exception("Groq AROMI chat failed")
        return "AI coach is unavailable right now. Please try again later."
