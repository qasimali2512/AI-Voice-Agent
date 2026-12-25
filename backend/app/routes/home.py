from fastapi import APIRouter

router = APIRouter()


@router.api_route("/", methods=["GET", "HEAD"])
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


@router.api_route("/health", methods=["GET", "HEAD"])
def health():
    return {
        "status": "healthy",
        "service": "AI Voice Agent",
    }
