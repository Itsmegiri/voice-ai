# Voice AI Appointment Agent

Frontend (React + Vite) with backend (FastAPI). Type text and hear it spoken; frontend connects to backend for status.

## Folder structure

```
Voice-AI-Appointment-Agent-Complete/
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── api.js
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── run.bat
│   └── app/
│       ├── __init__.py
│       └── api/
│           ├── __init__.py
│           └── routes.py
└── README.md
```

## Run the app

### 1. Backend

```bash
cd backend
run.bat
```

Or manually:

```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Backend runs at http://127.0.0.1:8000 (API docs at http://127.0.0.1:8000/docs).

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at http://localhost:5173. Open it in Chrome.

### 3. Use

- Type in the text box and press **Enter** or click **Speak** to hear the text (browser text-to-speech).
- The page shows backend connection status and config when the backend is running.
