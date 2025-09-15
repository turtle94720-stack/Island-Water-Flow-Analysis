@echo off
echo Starting Island Water Flow Analysis Servers...
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd /d E:\task\test task && C:\nvm4w\nodejs\node server\index.js"

echo Waiting for backend to start...
timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd /d E:\task\test task\client && C:\nvm4w\nodejs\npm start"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo Test Page: file:///E:/task/test%20task/test-frontend.html
echo.
echo Press any key to open the test page...
pause >nul

start "" "file:///E:/task/test%20task/test-frontend.html"

