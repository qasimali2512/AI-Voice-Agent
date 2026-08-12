<div align="center">

# 🎙 AI Voice Agent

### Modern AI Voice Assistant powered by React, FastAPI, Vapi & n8n

A full-stack AI Voice Agent that enables real-time voice conversations, automation workflows, and a modern responsive dashboard.

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.116-009688?style=for-the-badge&logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python)
![Vapi](https://img.shields.io/badge/Vapi-AI-blueviolet?style=for-the-badge)
![n8n](https://img.shields.io/badge/n8n-Automation-FF6D5A?style=for-the-badge&logo=n8n)
![MIT License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

</div>

---

# 📖 Overview

AI Voice Agent is a modern full-stack application that combines AI voice technology with workflow automation.

The project provides a clean dashboard, real-time voice interaction, analytics, and automation using **Vapi**, **FastAPI**, and **n8n**.

---

# ✨ Features

- 🎙 Real-Time AI Voice Calling
- 🤖 Vapi AI Integration
- ⚡ FastAPI REST API
- 🔄 n8n Workflow Automation
- 📊 Analytics Dashboard
- 📞 Call History
- 💬 Live Conversation Panel
- 🌙 Modern Dark UI
- 📱 Fully Responsive Design

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- Axios
- Framer Motion
- Lucide React
- React Router

## Backend

- FastAPI
- Python
- Requests
- HTTPX
- Python Dotenv

## AI

- Vapi
- OpenAI

## Automation

- n8n

---

# 📂 Project Structure

```text
AI-Voice-Agent/

├── backend/
│   ├── app/
│   ├── routes/
│   ├── services/
│   ├── config/
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/qasimali2512/AI-Voice-Agent.git
```

---

## Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend

```
http://127.0.0.1:8000
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend

```
http://localhost:5173
```

---

# 🔑 Environment Variables

## Backend

```env
VAPI_PUBLIC_KEY=
VAPI_ASSISTANT_ID=
N8N_WEBHOOK_URL=
```

## Frontend

```env
VITE_VAPI_PUBLIC_KEY=
VITE_ASSISTANT_ID=
VITE_BACKEND_URL=http://127.0.0.1:8000
```

---

# 📡 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | / | Health Check |
| POST | /start-call | Start AI Call |
| POST | /end-call | End AI Call |
| POST | /webhook | Receive Webhook |

---

# 🔄 Workflow

```
React Dashboard
        │
        ▼
FastAPI Backend
        │
        ▼
n8n Workflow
        │
        ▼
Vapi AI Assistant
        │
        ▼
Voice Response
```

---

# 📌 Future Improvements

- User Authentication
- Call Recording
- Dashboard Analytics
- CRM Integration
- Multi Assistant Support
- Google Calendar Integration



<div align="center">

⭐ If you found this project useful, consider giving it a star!

</div>
