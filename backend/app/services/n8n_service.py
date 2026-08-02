import requests

from app.config import N8N_WEBHOOK_URL


def trigger_n8n(data):
    if not N8N_WEBHOOK_URL:
        return {"status": "skipped", "reason": "N8N_WEBHOOK_URL not configured"}

    try:
        response = requests.post(
            N8N_WEBHOOK_URL,
            json=data,
            timeout=5,
        )
        response.raise_for_status()
        return response.json()
    except requests.RequestException as error:
        return {"status": "error", "message": str(error)}