from fastapi import APIRouter

from app.services.vapi_service import start_call
from app.services.vapi_service import end_call

router = APIRouter()


@router.post("/start")

def start():

    return start_call()


@router.post("/end")

def end():

    return end_call()