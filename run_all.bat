@echo off
echo ========================================
echo    Decode Minds - Full Stack Server
echo ========================================
echo.

:: Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

echo Starting Email Backend Server (Port 3000)...
start "Email Backend" cmd /k "npm run start:server"

echo Starting Frontend Dev Server (Port 8080)...
call npm run dev

pause
