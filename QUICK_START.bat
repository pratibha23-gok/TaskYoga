@echo off
REM Ekam Everyday - Quick Start Script for Windows
REM This script automates setup and running of both backend and frontend

echo.
echo ================================
echo 🧘 Ekam Everyday - Quick Start
echo ================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install from https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✓ Node.js %NODE_VERSION% found
echo.

REM Backend Setup
echo 📦 Setting up Backend...
cd backend

if not exist "node_modules" (
    echo   Installing dependencies...
    call npm install
)

if not exist ".env" (
    echo   Creating .env file...
    copy .env.example .env
    echo   ℹ️  Edit backend\.env if needed (MONGO_URI, JWT_SECRET)
)

echo ✓ Backend setup complete
echo.

REM Frontend Setup
echo 📦 Setting up Frontend...
cd ..\frontend

if not exist "node_modules" (
    echo   Installing dependencies...
    call npm install
)

cd ..
echo ✓ Frontend setup complete
echo.

REM Start Services
echo 🚀 Starting services...
echo.

REM Ask to seed database
set /p SEED="Seed database with sample data? (y/n): "
if /i "%SEED%"=="y" (
    echo 🌱 Seeding database...
    cd backend
    call npm run seed
    cd ..
    echo ✓ Database seeded
)

echo.
echo Starting Backend (port 5000)...
start "Ekam Everyday Backend" cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak

echo.
echo Starting Frontend (port 5173)...
start "Ekam Everyday Frontend" cmd /k "cd frontend && npm run dev"

timeout /t 3 /nobreak

echo.
echo ================================
echo ✓ Ekam Everyday is running!
echo ================================
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:5000
echo.
echo Test Credentials:
echo   Admin:  admin@example.com / Admin@123
echo   User:   user@example.com / User@123
echo.
pause
