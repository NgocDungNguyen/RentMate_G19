# Emergent Development Environment Starter Script
# This script starts both frontend and backend servers in separate PowerShell windows

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Emergent Development Environment" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$projectRoot = $PSScriptRoot

# Check if backend virtual environment exists
$backendVenv = Join-Path $projectRoot "backend\venv"
if (-not (Test-Path $backendVenv)) {
    Write-Host "Backend virtual environment not found!" -ForegroundColor Yellow
    Write-Host "Creating virtual environment..." -ForegroundColor Yellow
    
    Push-Location (Join-Path $projectRoot "backend")
    python -m venv venv
    & ".\venv\Scripts\Activate.ps1"
    pip install -r requirements.txt
    Pop-Location
    
    Write-Host "Virtual environment created" -ForegroundColor Green
}

# Check if frontend node_modules exists
$frontendModules = Join-Path $projectRoot "frontend\node_modules"
if (-not (Test-Path $frontendModules)) {
    Write-Host "Frontend dependencies not found!" -ForegroundColor Yellow
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    
    Push-Location (Join-Path $projectRoot "frontend")
    yarn install
    Pop-Location
    
    Write-Host "Dependencies installed" -ForegroundColor Green
}

# Check if .env files exist
$backendEnv = Join-Path $projectRoot "backend\.env"
$frontendEnv = Join-Path $projectRoot "frontend\.env"

if (-not (Test-Path $backendEnv)) {
    Write-Host "Backend .env file not found!" -ForegroundColor Yellow
    Write-Host "Please create backend\.env file with required variables" -ForegroundColor Yellow
    Write-Host "See backend\.env.example for reference" -ForegroundColor Yellow
    Write-Host ""
}

if (-not (Test-Path $frontendEnv)) {
    Write-Host "Frontend .env file not found!" -ForegroundColor Yellow
    Write-Host "Please create frontend\.env file with required variables" -ForegroundColor Yellow
    Write-Host "See frontend\.env.example for reference" -ForegroundColor Yellow
    Write-Host ""
}

Write-Host "Starting services..." -ForegroundColor Cyan
Write-Host ""

# Start Backend in new terminal
Write-Host "Starting Backend Server..." -ForegroundColor Green
$backendPath = Join-Path $projectRoot "backend"
$backendCommand = "cd '$backendPath'; Write-Host '=== Backend Server ===' -ForegroundColor Green; .\venv\Scripts\Activate.ps1; Write-Host 'Starting FastAPI server on http://localhost:8000' -ForegroundColor Yellow; Write-Host 'API Docs: http://localhost:8000/docs' -ForegroundColor Yellow; Write-Host ''; uvicorn server:app --reload --host 0.0.0.0 --port 8000"
Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendCommand

# Wait for backend to start
Write-Host "Waiting for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Start Frontend in new terminal
Write-Host "Starting Frontend Server..." -ForegroundColor Green
$frontendPath = Join-Path $projectRoot "frontend"
$frontendCommand = "cd '$frontendPath'; Write-Host '=== Frontend Server ===' -ForegroundColor Green; Write-Host 'Starting React development server on http://localhost:3000' -ForegroundColor Yellow; Write-Host ''; yarn start"
Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendCommand

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Development servers starting!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "URLs:" -ForegroundColor Cyan
Write-Host "   Frontend:  http://localhost:3000" -ForegroundColor Yellow
Write-Host "   Backend:   http://localhost:8000" -ForegroundColor Yellow
Write-Host "   API Docs:  http://localhost:8000/docs" -ForegroundColor Yellow
Write-Host ""
Write-Host "Tips:" -ForegroundColor Cyan
Write-Host "   Two new terminal windows will open" -ForegroundColor White
Write-Host "   Frontend will open in your default browser" -ForegroundColor White
Write-Host "   Press Ctrl+C in each terminal to stop servers" -ForegroundColor White
Write-Host ""
Write-Host "Documentation: See README.md and DEPLOYMENT_GUIDE.md" -ForegroundColor Cyan
Write-Host ""
