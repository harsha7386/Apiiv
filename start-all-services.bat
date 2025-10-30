@echo off
echo ========================================
echo    APIIV Complete System Startup
echo ========================================
echo.

REM Start Java Backend first
echo [1/3] Starting Java Backend (Port 8080)...
cd /d "%~dp0\java-backend"
start "APIIV Java Backend" cmd /k "mvn spring-boot:run"

REM Wait for backend to start
echo Waiting for backend to initialize...
timeout /t 10 /nobreak >nul

REM Start Main Website
echo [2/3] Starting Main Website (Port 3000)...
cd /d "%~dp0"
start "APIIV Main Website" cmd /k "npm start"

REM Wait then start Admin Dashboard
echo [3/3] Starting Admin Dashboard (Port 3001)...
timeout /t 5 /nobreak >nul
cd /d "%~dp0\admin-dashboard"
start "APIIV Admin Dashboard" cmd /k "npm start"

echo.
echo ========================================
echo All services started!
echo Main Website: http://localhost:3000
echo Admin Dashboard: http://localhost:3001
echo Backend API: http://localhost:8080/api/health
echo Admin Password: apiiv2024admin
echo ========================================
echo.
echo Make sure MySQL is running!
pause