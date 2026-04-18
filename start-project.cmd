@echo off
echo Starting Early Bird services...

echo Starting Backend Server on port 5000...
start "Early Bird Backend" cmd /k "node backend\routes\server.js"

echo Starting Frontend Server on preferred port 8080...
start "Early Bird Frontend" cmd /k "node scripts\serve-frontend.js"

echo Both services have been started!
echo You can access the backend at http://localhost:5000
echo You can access the frontend at http://localhost:8080 or the next free port if 8080 is busy
