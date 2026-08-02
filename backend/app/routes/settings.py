from fastapi import APIRouter

from app.config import N8N_WEBHOOK_URL, VAPI_API_KEY

router = APIRouter()


@router.get("/")
def get_settings():
    return {
        "integrations": {
            "vapi": {
                "name": "Vapi AI",
                "status": "connected" if VAPI_API_KEY else "not_configured",
                "description": "Voice AI assistant for real-time calls",
            },
            "n8n_webhook": {
                "name": "n8n Webhook",
                "status": "connected" if N8N_WEBHOOK_URL else "not_configured",
                "url": N8N_WEBHOOK_URL or "",
                "description": "Automation workflow for voice events",
            },
            "google_sheets": {
                "name": "Google Sheets",
                "status": "connected" if N8N_WEBHOOK_URL else "not_configured",
                "description": "Call logs saved via n8n workflow",
            },
            "google_calendar": {
                "name": "Google Calendar",
                "status": "connected" if N8N_WEBHOOK_URL else "not_configured",
                "description": "Appointments synced via n8n workflow",
            },
        }
    }
