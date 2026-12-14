@echo off
title Digital Safety Toolkit - Startup
cd /d "%~dp0"

set "PY=python"
if exist "%~dp0.venv\Scripts\python.exe" (
    set "PY=%~dp0.venv\Scripts\python.exe"
)

echo ==========================================
echo   DIGITAL SAFETY TOOLKIT - STARTING
echo ==========================================
echo Using Python: %PY%

echo Starting Module 1 (Recovery - Port 5001)...
start "Module 1 - Recovery" /D "%~dp0backend\modules\module1_recovery\backend" cmd /k "%PY%" app.py
timeout /t 2 /nobreak >nul

echo Starting Module 2 (Link Check - Port 5002)...
start "Module 2 - Link Check" /D "%~dp0backend\modules\module2_link\backend" cmd /k "%PY%" app.py
timeout /t 2 /nobreak >nul

echo Starting Module 3 (Financial - Port 5003)...
start "Module 3 - Financial" /D "%~dp0backend\modules\module3_financial\backend" cmd /k "%PY%" app.py
timeout /t 2 /nobreak >nul

echo Starting Module 4 (Safety - Port 5004)...
start "Module 4 - Safety" /D "%~dp0backend\modules\module4_safety" cmd /k "%PY%" safety_api.py
timeout /t 2 /nobreak >nul

echo Starting Central API Gateway (Port 5000)...
start "Digital Safety Gateway" /D "%~dp0backend" cmd /k "%PY%" gateway.py
timeout /t 3 /nobreak >nul

echo Starting Frontend Website (Port 8000)...
start "Digital Safety Website" /D "%~dp0frontend" cmd /k "%PY%" -m http.server 8000 --directory "%~dp0frontend"

echo.
echo All services launched!
echo Website: http://127.0.0.1:8000
echo Gateway: http://127.0.0.1:5000/api/health
echo.
pause
