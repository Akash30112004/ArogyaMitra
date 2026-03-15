import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.database.db import init_db
from app.routers import auth, health_profile, workout, nutrition, ai_chat, progress
from app.utils.config import settings


def configure_logging() -> None:
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s %(levelname)s %(name)s %(message)s",
    )


@asynccontextmanager
async def lifespan(app: FastAPI):
    configure_logging()
    await init_db()
    yield


app = FastAPI(title=settings.app_name, lifespan=lifespan)

allowed_origins = [origin.strip() for origin in settings.cors_origins.split(",") if origin.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception):
    logging.getLogger("app").exception("Unhandled exception")
    return JSONResponse(status_code=500, content={"detail": "Internal server error"})


app.include_router(auth.router, prefix=settings.api_v1_prefix, tags=["auth"])
app.include_router(health_profile.router, prefix=settings.api_v1_prefix, tags=["health"])
app.include_router(workout.router, prefix=settings.api_v1_prefix, tags=["workout"])
app.include_router(nutrition.router, prefix=settings.api_v1_prefix, tags=["nutrition"])
app.include_router(ai_chat.router, prefix=settings.api_v1_prefix, tags=["ai"])
app.include_router(progress.router, prefix=settings.api_v1_prefix, tags=["progress"])
