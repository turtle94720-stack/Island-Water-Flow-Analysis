@echo off
echo Starting Island Water Flow Analysis Application...
echo.

echo Starting backend server...
start "Backend Server" cmd /k "npm start"

timeout /t 3 /nobreak >nul

echo Starting frontend development server...
start "Frontend Server" cmd /k "cd client && npm start"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit...
pause >nul

