@echo off
setlocal
title Design Studio Launcher

echo ==================================================
echo    Starting Design Studio (Admin + Frontend)
echo ==================================================

:: 1. Install dependencies if missing
if not exist "node_modules" (
    echo [INFO] node_modules not found. Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed.
        pause
        exit /b 1
    )
)

:: 2. Start Backend Server
echo.
echo [INFO] Starting Backend Server on Port 3000...
start "Design Studio - Backend" cmd /k "npm run start:server"

:: 3. Start Frontend Server
echo.
echo [INFO] Starting Frontend Dev Server on Port 8080...
start "Design Studio - Frontend" cmd /k "npm run dev"

:: 4. Wait for servers to initialize
echo.
echo [INFO] Waiting for servers to initialize...
timeout /t 5 >nul

:: 5. Open Browser to Admin Dashboard
echo.
echo [INFO] Opening Admin Dashboard...
start http://localhost:8080/#/admin

echo.
echo ==================================================
echo    System Running!
echo    - Frontend: http://localhost:8080
echo    - Admin:    http://localhost:8080/#/admin
echo    - Backend:  http://localhost:3000
echo ==================================================
echo.
pause
