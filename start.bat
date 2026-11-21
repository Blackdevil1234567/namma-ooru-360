@echo off
title NAMMA OORU 360 - Startup Launcher
color 0B

echo =====================================================================
echo           NAMMA OORU 360 ^| நம்ம ஊரு 360
echo   One App. Every Service. One Connected Community.
echo =====================================================================
echo.

:: Navigate to script directory
cd /d "%~dp0"

:: 1. Check if node is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not found on your PATH!
    echo Please install Node.js from https://nodejs.org/ and try again.
    pause
    exit /b 1
)

:: 2. Check if dependencies are installed
if not exist "node_modules\" (
    echo [SETUP] First-time setup detected. Installing dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] npm install failed. Please check your internet connection.
        pause
        exit /b 1
    )
    echo [SETUP] Dependencies successfully installed.
    echo.
)

echo [1/3] Launching Backend Server on http://localhost:5000 ...
start "NAMMA OORU 360 - Backend API (:5000)" cmd /k "cd /d "%~dp0" && npm --workspace=server run start"

echo [2/3] Launching Resident Mobile App on http://localhost:3000 ...
start "NAMMA OORU 360 - Frontend App (:3000)" cmd /k "cd /d "%~dp0" && npm --workspace=apps/resident-mobile run dev"

echo [3/3] Waiting for servers to initialize...
timeout /t 3 /nobreak >nul

echo.
echo Opening browser at http://localhost:3000 ...
start http://localhost:3000

echo.
echo =====================================================================
echo   NAMMA OORU 360 is now running!
echo   - Frontend: http://localhost:3000
echo   - Backend:  http://localhost:5000
echo.
echo   Keep the server windows open while testing.
echo   To stop the application, simply close the opened command windows.
echo =====================================================================
echo.
pause
