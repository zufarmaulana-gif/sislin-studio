@echo off
title SISLIN Studio - Media Pembelajaran Sistem Linier
cd /d "%~dp0"
echo ============================================================
echo   SISLIN STUDIO - Sistem Linier SA 2026 (FILKOM UB)
echo   Membuka server lokal di http://127.0.0.1:5173 ...
echo ============================================================
start "" http://127.0.0.1:5173
npm.cmd run dev
pause
