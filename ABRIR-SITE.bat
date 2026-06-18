@echo off
title Fort Locadora - Servidor do Site
cd /d "%~dp0"
echo ============================================
echo   FORT LOCADORA - iniciando o site...
echo   Aguarde aparecer "Ready" e abra:
echo   http://localhost:3000
echo ============================================
echo.
start "" http://localhost:3000
call npm run dev
pause
