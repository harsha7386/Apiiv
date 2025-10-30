@echo off
echo ========================================
echo    APIIV Complete Project Startup
echo ========================================
echo.
echo Starting all services...
echo.

echo 1. Starting Java Spring Boot Backend (Port 8080)...
start "Java Backend" cmd /k "cd java-backend && mvn spring-boot:run"

timeout /t 5 /nobreak >nul

echo 2. Starting Main Website (Port 3000)...
start "Main Website" cmd /k "cd main-website && npm start"

timeout /t 3 /nobreak >nul

echo 3. Starting Admin Dashboard (Port 3001)...
start "Admin Dashboard" cmd /k "cd admin-dashboard && npm start"

echo.
echo ========================================
echo    All Services Started!
echo ========================================
echo.
echo Access URLs:
echo - Java Backend API: http://localhost:8080
echo - Main Website: http://localhost:3000  
echo - Admin Dashboard: http://localhost:3001
echo.
echo Press any key to close this window...
pause >nul