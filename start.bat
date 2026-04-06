@echo off
echo Starting SAPNO KA GHAR Real Estate Platform...
echo.
echo ========================================
echo    SAPNO KA GHAR
echo    Real Estate Platform
echo ========================================
echo.
echo Frontend: http://localhost:3000
echo Admin Panel: http://localhost:3000/admin-login
echo Email: admin@sapnoghar.com
echo Password: admin123
echo.
echo Starting servers...
echo.

REM Start Backend
cd /d "%~dp0\backend"
start "Backend Server" cmd /k "npm start"

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Start Frontend
cd /d "%~dp0"
start "Frontend Server" cmd /k "npm start"

echo.
echo ========================================
echo    Servers are starting...
echo    Frontend: http://localhost:3000
echo    Admin: http://localhost:3000/admin-login
echo ========================================
echo.
pause
