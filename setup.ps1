# Quick Setup Script for Emergent Application
# Run this first time to set up your development environment

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Emergent - Quick Setup Script" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$projectRoot = $PSScriptRoot

# Function to check if a command exists
function Test-Command {
    param($command)
    try {
        if (Get-Command $command -ErrorAction Stop) {
            return $true
        }
    }
    catch {
        return $false
    }
}

# Check prerequisites
Write-Host "Checking prerequisites..." -ForegroundColor Cyan
Write-Host ""

$allGood = $true

# Check Node.js
if (Test-Command "node") {
    $nodeVersion = node --version
    Write-Host "Node.js: $nodeVersion - OK" -ForegroundColor Green
} else {
    Write-Host "Node.js not found! Please install from https://nodejs.org/" -ForegroundColor Red
    $allGood = $false
}

# Check Yarn
if (Test-Command "yarn") {
    $yarnVersion = yarn --version
    Write-Host "Yarn: v$yarnVersion - OK" -ForegroundColor Green
} else {
    Write-Host "Yarn not found. Installing..." -ForegroundColor Yellow
    npm install -g yarn
}

# Check Python
if (Test-Command "python") {
    $pythonVersion = python --version
    Write-Host "Python: $pythonVersion - OK" -ForegroundColor Green
} else {
    Write-Host "Python not found! Please install from https://www.python.org/" -ForegroundColor Red
    $allGood = $false
}

# Check pip
if (Test-Command "pip") {
    Write-Host "pip: installed - OK" -ForegroundColor Green
} else {
    Write-Host "pip not found! Please install Python with pip" -ForegroundColor Red
    $allGood = $false
}

Write-Host ""

if (-not $allGood) {
    Write-Host "Please install missing prerequisites and run this script again." -ForegroundColor Red
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Setting up Backend" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Setup Backend
Push-Location (Join-Path $projectRoot "backend")

Write-Host "Creating Python virtual environment..." -ForegroundColor Yellow
python -m venv venv

Write-Host "Activating virtual environment..." -ForegroundColor Yellow
& ".\venv\Scripts\Activate.ps1"

Write-Host "Installing Python dependencies..." -ForegroundColor Yellow
pip install --upgrade pip
pip install -r requirements.txt

# Create .env if not exists
if (-not (Test-Path ".env")) {
    Write-Host "Creating backend .env file..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "Please edit backend\.env with your MongoDB connection string" -ForegroundColor Yellow
}

Pop-Location

Write-Host "Backend setup complete!" -ForegroundColor Green
Write-Host ""

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Setting up Frontend" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Setup Frontend
Push-Location (Join-Path $projectRoot "frontend")

Write-Host "Installing Node dependencies (this may take a few minutes)..." -ForegroundColor Yellow
yarn install

# Create .env if not exists
if (-not (Test-Path ".env")) {
    Write-Host "Creating frontend .env file..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
}

Pop-Location

Write-Host "Frontend setup complete!" -ForegroundColor Green
Write-Host ""

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Configure your environment variables:" -ForegroundColor White
Write-Host "   Edit backend\.env with your MongoDB connection string" -ForegroundColor Yellow
Write-Host "   Edit frontend\.env if needed (default should work)" -ForegroundColor Yellow
Write-Host ""
Write-Host "2. Start MongoDB (if running locally):" -ForegroundColor White
Write-Host "   Or use MongoDB Atlas (recommended)" -ForegroundColor Yellow
Write-Host ""
Write-Host "3. Start the development servers:" -ForegroundColor White
Write-Host "   Run: .\start-dev.ps1" -ForegroundColor Yellow
Write-Host ""
Write-Host "Documentation:" -ForegroundColor Cyan
Write-Host "   README.md - Overview and quick start" -ForegroundColor White
Write-Host "   DEPLOYMENT_GUIDE.md - Detailed deployment instructions" -ForegroundColor White
Write-Host ""
Write-Host "Useful URLs (after starting servers):" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "   Backend: http://localhost:8000" -ForegroundColor White
Write-Host "   API Docs: http://localhost:8000/docs" -ForegroundColor White
Write-Host ""
Write-Host "Need help? See DEPLOYMENT_GUIDE.md for troubleshooting!" -ForegroundColor Yellow
Write-Host ""
Read-Host "Press Enter to exit"
