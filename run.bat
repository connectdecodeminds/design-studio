@echo off
echo ========================================
echo    Design Studio - Development Server
echo ========================================
echo.

:: Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo ERROR: Failed to install dependencies!
        pause
        exit /b 1
    )
    echo.
    echo Dependencies installed successfully!
    echo.
)

echo Starting development server...
echo.
echo The application will open in your browser at http://localhost:5173
echo Press Ctrl+C to stop the server.
echo.

:: Run the development server
call npm run dev

pause
