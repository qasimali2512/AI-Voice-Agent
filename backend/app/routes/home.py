from fastapi import APIRouter

router = APIRouter()


@router.get("/")
def home():
    return {
        "project": "AI Voice Agent",
        "status": "Running"
    }


@router.get("/status")
def status():
    return {
        "backend": "online",
        "vapi": "configured",
        "n8n": "configured",
    }