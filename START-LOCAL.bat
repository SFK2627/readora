@echo off
cd /d "%~dp0"
where py >nul 2>nul
if not errorlevel 1 (
  set "PY=py -3"
) else (
  where python >nul 2>nul
  if errorlevel 1 (
    echo Python 3 is required for this local server. You can still open index.html directly.
    pause
    exit /b 1
  )
  set "PY=python"
)
echo Open http://localhost:8000 in your browser. Keep this window open while using Readora.
%PY% -m http.server 8000 --bind 127.0.0.1
pause
