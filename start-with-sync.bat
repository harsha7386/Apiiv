@echo off
echo ========================================
echo    APIIV - Starting All Services
echo ========================================
echo.

REM Start sync server
echo [1/3] Starting sync server (Port 3002)...
start "APIIV Sync Server" cmd /k "node sync-data.js"

REM Wait 2 seconds
timeout /t 2 /nobreak >nul

REM Start main website
echo [2/3] Starting main website (Port 3000)...
start "APIIV Main Website" cmd /k "npm start"

REM Wait 3 seconds
timeout /t 3 /nobreak >nul

REM Start admin dashboard
echo [3/3] Starting admin dashboard (Port 3001)...
cd admin-dashboard
start "APIIV Admin Dashboard" cmd /k "npm start"

echo.
echo ========================================
echo All services started!
echo Main Website: http://localhost:3000
echo Admin Dashboard: http://localhost:3001
echo Sync Server: http://localhost:3002
echo ========================================
echo.
pause