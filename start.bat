@echo off
title Cyber Sentinel — AI Cyber Defense System

echo ============================================
echo   CYBER SENTINEL — AI Cyber Defense System
echo   by Rohit Nalawade
echo ============================================
echo.

:: Check if virtual environment exists
if not exist "backend\venv\Scripts\activate.bat" (
    echo [SETUP] Creating Python virtual environment...
    cd backend
    python -m venv venv
    call venv\Scripts\activate.bat
    echo [SETUP] Installing Python dependencies...
    pip install -r requirements.txt
    cd ..
) else (
    echo [OK] Python virtual environment found.
)

:: Check if node_modules exists
if not exist "frontend\node_modules" (
    echo [SETUP] Installing Node.js dependencies...
    cd frontend
    npm install
    cd ..
) else (
    echo [OK] Node modules found.
)

echo.
echo [START] Launching Flask backend on http://127.0.0.1:5000 ...
start "Cyber Sentinel — Backend" cmd /k "cd /d %~dp0backend && venv\Scripts\activate && python run.py"

:: Wait a moment for backend to start
timeout /t 3 /nobreak > nul

echo [START] Launching React frontend on http://localhost:8080 ...
start "Cyber Sentinel — Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo [READY] Both servers are starting up...
echo   Backend API : http://127.0.0.1:5000/api/status
echo   Frontend UI : http://localhost:8080
echo.
echo Login with: admin / cyber2024
echo.
pause
