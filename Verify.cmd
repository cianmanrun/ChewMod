@echo off
cd /d "%~dp0"
where python.exe >nul 2>nul
if errorlevel 1 (
 py -3 -B verify.py
) else (
 python -B verify.py
)
pause
