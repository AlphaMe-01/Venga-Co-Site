@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed or not available in Command Prompt.
  echo Install Node.js first, then try again.
  pause
  exit /b 1
)
start "Venga Co Preview Server" /min cmd /c "node preview-server.js"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:4173"
