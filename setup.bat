@echo off
echo ========================================
echo    APIIV Global Solutions - Quick Setup
echo ========================================
echo.
echo Installing dependencies for both projects...
echo.

REM Install main website dependencies
echo [1/2] Installing main website dependencies...
call npm install

REM Install admin dashboard dependencies
echo [2/2] Installing admin dashboard dependencies...
cd admin-dashboard
call npm install
cd ..

echo.
echo ========================================
echo Setup complete!
echo.
echo To start both projects automatically:
echo Double-click: auto-start.bat
echo.
echo Or start manually:
echo Main Website: npm start (Port 3000)
echo Admin Dashboard: cd admin-dashboard && npm start (Port 3001)
echo Admin Password: apiiv2024admin
echo ========================================
echo.
pause