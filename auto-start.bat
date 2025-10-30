@echo off
echo ========================================
echo    APIIV Global Solutions - Auto Start
echo ========================================
echo.
echo Installing dependencies and starting both projects...
echo.

REM Install main website dependencies
echo [1/4] Installing main website dependencies...
cd /d "%~dp0"
call npm install

REM Install admin dashboard dependencies
echo [2/4] Installing admin dashboard dependencies...
cd /d "%~dp0\admin-dashboard"
call npm install

REM Start main website in new window
echo [3/4] Starting main website (Port 3000)...
cd /d "%~dp0"
start "APIIV Main Website" cmd /k "npm start"

REM Wait 5 seconds then start admin dashboard
echo [4/4] Starting admin dashboard (Port 3001)...
timeout /t 5 /nobreak >nul
cd /d "%~dp0\admin-dashboard"
start "APIIV Admin Dashboard" cmd /k "npm start"

echo.
echo ========================================
echo Both projects are starting...
echo Main Website: http://localhost:3000
echo Admin Dashboard: http://localhost:3001
echo Admin Password: apiiv2024admin
echo ========================================
echo.
pause