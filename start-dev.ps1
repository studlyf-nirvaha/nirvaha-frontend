# Nirvaha Development Environment Startup Script
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "    NIRVAHA DEVELOPMENT ENVIRONMENT" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check prerequisites
Write-Host "Checking prerequisites..." -ForegroundColor Yellow

# Check Node.js
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ ERROR: Node.js is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

# Check MongoDB
$mongodbRunning = Get-Process -Name "mongod" -ErrorAction SilentlyContinue
if ($mongodbRunning) {
    Write-Host "✅ MongoDB is running" -ForegroundColor Green
} else {
    Write-Host "⚠️  WARNING: MongoDB might not be running" -ForegroundColor Yellow
    Write-Host "Please start MongoDB before continuing" -ForegroundColor Yellow
    Write-Host ""
}

Write-Host ""
Write-Host "Installing/Updating dependencies..." -ForegroundColor Yellow

# Install Backend dependencies
Write-Host "Installing Backend dependencies..." -ForegroundColor Cyan
Set-Location "Nirvaha-Backend"
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    npm install
} else {
    Write-Host "Backend dependencies already installed" -ForegroundColor Green
}

# Install Frontend dependencies
Write-Host ""
Write-Host "Installing Frontend dependencies..." -ForegroundColor Cyan
Set-Location "..\frontend-nirvaha-main"
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
    npm install
} else {
    Write-Host "Frontend dependencies already installed" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting Development Servers..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Start Backend
Write-Host ""
Write-Host "Starting Backend Server on port 5000..." -ForegroundColor Green
$backendPath = Join-Path $PSScriptRoot "Nirvaha-Backend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath'; Write-Host 'Backend Server Starting...' -ForegroundColor Cyan; npm run dev"

# Wait for backend to start
Write-Host ""
Write-Host "Waiting 5 seconds for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Start Frontend
Write-Host ""
Write-Host "Starting Frontend Server on port 5173..." -ForegroundColor Green
$frontendPath = Join-Path $PSScriptRoot "frontend-nirvaha-main"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendPath'; Write-Host 'Frontend Server Starting...' -ForegroundColor Cyan; npm run dev"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Development Environment Started!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Backend:  http://localhost:5000" -ForegroundColor White
Write-Host "Frontend: http://localhost:5173" -ForegroundColor White
Write-Host ""
Write-Host "Health Check: http://localhost:5000/api/health" -ForegroundColor Gray
Write-Host ""
Write-Host "Press any key to open the application..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

Write-Host "Opening application in browser..." -ForegroundColor Green
Start-Process "http://localhost:5173"

Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")