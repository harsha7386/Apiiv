@echo off
echo ========================================
echo    APIIV Java Backend Server
echo ========================================
echo.
echo Starting Java Spring Boot Backend...
echo.

cd /d "%~dp0"

echo Checking if Maven is installed...
mvn --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Maven not found! Please install Maven first.
    echo Download from: https://maven.apache.org/download.cgi
    pause
    exit /b 1
)

echo ✅ Maven found!
echo.

echo Installing dependencies...
call mvn clean install -q

echo.
echo Starting Spring Boot application...
echo Backend will be available at: http://localhost:8080
echo API Health Check: http://localhost:8080/api/health
echo.

call mvn spring-boot:run

pause