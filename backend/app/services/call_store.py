import json
import uuid
from datetime import datetime, timezone
from pathlib import Path

DATA_DIR = Path(__file__).parent.parent.parent / "data"
CALLS_FILE = DATA_DIR / "calls.json"


def _ensure_data_file():
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    if not CALLS_FILE.exists():
        CALLS_FILE.write_text("[]", encoding="utf-8")


def _load_calls():
    _ensure_data_file()
    return json.loads(CALLS_FILE.read_text(encoding="utf-8"))


def _save_calls(calls):
    _ensure_data_file()
    CALLS_FILE.write_text(json.dumps(calls, indent=2), encoding="utf-8")


def _now_iso():
    return datetime.now(timezone.utc).isoformat()


def get_all_calls():
    calls = _load_calls()
    return sorted(calls, key=lambda c: c.get("started_at", ""), reverse=True)


def get_call(call_id):
    for call in _load_calls():
        if call["id"] == call_id:
            return call
    return None


def create_call(title="Voice Call"):
    call = {
        "id": str(uuid.uuid4()),
        "title": title,
        "status": "active",
        "started_at": _now_iso(),
        "ended_at": None,
        "duration_seconds": 0,
        "transcripts": [],
        "messages": [],
        "n8n_events": [],
    }
    calls = _load_calls()
    calls.append(call)
    _save_calls(calls)
    return call


def update_call(call_id, **updates):
    calls = _load_calls()
    for call in calls:
        if call["id"] == call_id:
            call.update(updates)
            _save_calls(calls)
            return call
    return None


def end_call(call_id):
    call = get_call(call_id)
    if not call:
        return None

    ended_at = _now_iso()
    started = datetime.fromisoformat(call["started_at"])
    ended = datetime.fromisoformat(ended_at)
    duration = int((ended - started).total_seconds())

    return update_call(
        call_id,
        status="completed",
        ended_at=ended_at,
        duration_seconds=max(duration, 0),
    )


def add_transcript(call_id, text, role="user"):
    call = get_call(call_id)
    if not call:
        return None

    entry = {"text": text, "role": role, "time": _now_iso()}
    call["transcripts"].append(entry)
    call["messages"].append(entry)
    return update_call(call_id, transcripts=call["transcripts"], messages=call["messages"])


def add_n8n_event(call_id, event):
    call = get_call(call_id)
    if not call:
        return None

    event["time"] = _now_iso()
    call["n8n_events"].append(event)
    return update_call(call_id, n8n_events=call["n8n_events"])


def get_analytics():
    calls = get_all_calls()
    completed = [c for c in calls if c["status"] == "completed"]
    total_duration = sum(c.get("duration_seconds", 0) for c in completed)
    total_messages = sum(len(c.get("messages", [])) for c in calls)

    success_rate = 100 if calls else 0
    if calls:
        success_rate = round((len(completed) / len(calls)) * 100)

    return {
        "total_calls": len(calls),
        "completed_calls": len(completed),
        "active_calls": len([c for c in calls if c["status"] == "active"]),
        "total_minutes": round(total_duration / 60, 1),
        "total_messages": total_messages,
        "success_rate": success_rate,
        "avg_duration_seconds": round(total_duration / len(completed), 1) if completed else 0,
        "calls_by_day": _calls_by_day(calls),
    }


def _calls_by_day(calls):
    days = {}
    for call in calls:
        day = call.get("started_at", "")[:10]
        if day:
            days[day] = days.get(day, 0) + 1
    return [{"date": k, "count": v} for k, v in sorted(days.items())]
