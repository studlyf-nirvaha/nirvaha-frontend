@echo off
echo ========================================
echo    NIRVAHA DEVELOPMENT ENVIRONMENT
echo ========================================
echo.

echo Checking prerequisites...

:: Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

:: Check if MongoDB is running
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if errorlevel 1 (
    echo WARNING: MongoDB might not be running
    echo Please start MongoDB before continuing
    echo.
)

echo Node.js version:
node --version

echo.
echo Installing/Updating dependencies...

echo Installing Backend dependencies...
cd Nirvaha-Backend
if not exist node_modules (
    echo Installing backend dependencies...
    npm install
) else (
    echo Backend dependencies already installed
)

echo.
echo Installing Frontend dependencies...
cd ..\frontend-nirvaha-main
if not exist node_modules (
    echo Installing frontend dependencies...
    npm install
) else (
    echo Frontend dependencies already installed
)

echo.
echo ========================================
echo Starting Development Servers...
echo ========================================

echo.
echo Starting Backend Server on port 5000...
start "Nirvaha Backend" cmd /k "cd /d %~dp0Nirvaha-Backend && echo Backend Server Starting... && npm run dev"

echo.
echo Waiting 5 seconds for backend to initialize...
timeout /t 5 /nobreak >nul

echo.
echo Starting Frontend Server on port 5173...
start "Nirvaha Frontend" cmd /k "cd /d %~dp0frontend-nirvaha-main && echo Frontend Server Starting... && npm run dev"

echo.
echo ========================================
echo Development Environment Started!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Health Check: http://localhost:5000/api/health
echo.
echo Press any key to open the application...
pause >nul

echo Opening application in browser...
start http://localhost:5173

echo.
echo Press any key to exit...
pause >nul