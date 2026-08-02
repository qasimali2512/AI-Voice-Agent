from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.call_store import (
    add_n8n_event,
    add_transcript,
    create_call,
    end_call,
    get_all_calls,
    get_analytics,
    get_call,
    update_call,
)

router = APIRouter()


class CreateCallBody(BaseModel):
    title: str = "Voice Call"


class TranscriptBody(BaseModel):
    text: str
    role: str = "user"


class N8nEventBody(BaseModel):
    type: str
    data: dict = {}


@router.get("/")
def list_calls():
    return get_all_calls()


@router.get("/analytics")
def analytics():
    return get_analytics()


@router.get("/{call_id}")
def get_single_call(call_id: str):
    call = get_call(call_id)
    if not call:
        raise HTTPException(status_code=404, detail="Call not found")
    return call


@router.post("/")
def start_call_record(body: CreateCallBody):
    return create_call(body.title)


@router.post("/{call_id}/transcript")
def save_transcript(call_id: str, body: TranscriptBody):
    call = add_transcript(call_id, body.text, body.role)
    if not call:
        raise HTTPException(status_code=404, detail="Call not found")
    return call


@router.post("/{call_id}/end")
def finish_call(call_id: str):
    call = end_call(call_id)
    if not call:
        raise HTTPException(status_code=404, detail="Call not found")
    return call


@router.post("/{call_id}/n8n")
def save_n8n_event(call_id: str, body: N8nEventBody):
    call = add_n8n_event(call_id, {"type": body.type, "data": body.data})
    if not call:
        raise HTTPException(status_code=404, detail="Call not found")
    return call
