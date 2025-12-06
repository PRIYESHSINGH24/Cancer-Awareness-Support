@echo off
REM Simple HTTP Server for Cancer Awareness Website
REM Requires Python to be installed

cd /d "%~dp0"

echo Starting Cancer Awareness & Support Website...
echo.
echo Open your browser and navigate to: http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo.

REM Check if Python 3 is available
python --version >nul 2>&1
if errorlevel 1 (
    echo Python is not installed or not in PATH.
    echo Please install Python from https://www.python.org/
    pause
    exit /b 1
)

REM Start the HTTP server
python -m http.server 8000

pause
