@echo off
title NAMMA OORU 360 - Shutdown Utility
color 0C

echo =====================================================================
echo           NAMMA OORU 360 - Stopping Running Services
echo =====================================================================
echo.

echo Stopping processes on Port 3000 (Frontend)...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000 ^| findstr LISTENING') do (
    taskkill /F /PID %%a >nul 2>&1
)

echo Stopping processes on Port 5000 (Backend)...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5000 ^| findstr LISTENING') do (
    taskkill /F /PID %%a >nul 2>&1
)

echo.
echo All NAMMA OORU 360 services stopped cleanly.
echo.
timeout /t 2 >nul
exit /b 0
