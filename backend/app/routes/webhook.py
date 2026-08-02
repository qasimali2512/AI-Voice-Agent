from fastapi import APIRouter, Request

from app.services.n8n_service import trigger_n8n

router = APIRouter()


@router.post("/voice")
async def voice(request: Request):
    body = await request.json()
    call_id = body.get("call_id")

    result = trigger_n8n(body)

    if call_id:
        from app.services.call_store import add_n8n_event

        add_n8n_event(call_id, {
            "type": body.get("type", "voice_event"),
            "data": body,
            "response": result,
        })

    return result
