# 🛡️ Cyber Sentinel — AI-Powered Cyber Defense System

An integrated full-stack cyber defense dashboard combining:
- **Python Flask backend** with fuzzy logic expert system + trained ML model (Random Forest)
- **React + TypeScript frontend** with live threat visualization dashboard

---

## 📁 Project Structure

```
cyber-sentinel/
├── backend/                     # Python Flask API
│   ├── src/
│   │   ├── cyber_defense_system.py   # Fuzzy logic threat engine
│   │   ├── dashboard.py              # Flask routes + ML prediction
│   │   └── config.py                 # App config
│   ├── threat_model.pkl              # Pre-trained Random Forest model
│   ├── train_model.py                # Training script (KDD dataset)
│   ├── requirements.txt              # Python dependencies
│   └── run.py                        # Backend entrypoint
│
├── frontend/                    # React + TypeScript UI
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.tsx             # Auth page (brute-force detection)
│   │   │   └── Dashboard.tsx         # Live SOC dashboard
│   │   ├── components/               # Gauge, Chart, ActivityFeed, etc.
│   │   └── lib/security-engine.ts    # API client + fallback simulation
│   ├── vite.config.ts                # Dev proxy → Flask backend
│   └── package.json
│
├── start.bat                    # One-click launcher (Windows)
└── README.md
```

---

## 🚀 Getting Started

### 1. Set up the Backend

```bash
cd backend

# Install dependencies (into a virtual environment)
python -m venv venv
venv\Scripts\activate       # Windows
pip install -r requirements.txt

# Start the Flask API server
python run.py
```

Backend runs at: **http://127.0.0.1:5000**

API endpoint: `GET /api/status` → returns JSON with `risk`, `status`, `feed`, `ml_prediction`

### 2. Set up the Frontend

```bash
cd frontend

# Install Node.js dependencies
npm install

# Start the dev server
npm run dev
```

Frontend runs at: **http://localhost:8080**

### 3. One-click Launch (Windows)

Double-click **`start.bat`** to launch both servers in separate windows.

---

## 🔐 Login Credentials (Demo)

| Field    | Value      |
|----------|-----------|
| Username | `admin`    |
| Password | `cyber2024` |

---

## 🧠 How It Works

1. **Login** — Failed attempts are fed into the fuzzy threat engine to raise the initial threat level
2. **Backend** — Every 2 seconds the ML model (trained on KDD Cup 99 dataset) predicts NORMAL/ATTACK
3. **Frontend** — Fetches `/api/status`, renders live gauge, chart, and activity feed
4. **Fallback** — If backend is offline, the frontend simulates data using the same fuzzy logic algorithm

---

## 👤 Author

**Rohit Nalawade** — AI Cyber Defense System (v1.0)
