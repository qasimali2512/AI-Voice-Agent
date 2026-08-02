import os
from dotenv import load_dotenv

load_dotenv()

VAPI_API_KEY = os.getenv("VAPI_API_KEY")

N8N_WEBHOOK_URL = os.getenv("N8N_WEBHOOK_URL")