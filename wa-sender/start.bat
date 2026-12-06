@echo off
cd /d "%~dp0"
title Nafes WhatsApp Sender
where node >nul 2>nul
if errorlevel 1 (
  echo Installing Node.js, please wait...
  winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
  set "PATH=%PATH%;%ProgramFiles%\nodejs"
)
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install the LTS version from https://nodejs.org then run this file again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing packages, this takes a few minutes the first time...
  call npm install
  if errorlevel 1 ( pause & exit /b 1 )
)
:run
echo.
echo Starting. When a QR code appears, scan it from WhatsApp ^> Linked devices.
node send.js 2>error.txt
echo Stopped. Restarting in 10 seconds. Close this window to quit.
timeout /t 10 /nobreak >nul
goto run
