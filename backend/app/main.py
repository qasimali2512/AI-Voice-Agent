from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import home
from app.routes import vapi
from app.routes import webhook
from app.routes import calls
from app.routes import settings

app = FastAPI(
    title="AI Voice Agent",
    version="1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(home.router)

app.include_router(
    vapi.router,
    prefix="/api/vapi",
    tags=["Vapi"]
)

app.include_router(
    webhook.router,
    prefix="/api/webhook",
    tags=["Webhook"]
)

app.include_router(
    calls.router,
    prefix="/api/calls",
    tags=["Calls"]
)

app.include_router(
    settings.router,
    prefix="/api/settings",
    tags=["Settings"]
)