#!/bin/bash

# Ekam Everyday - Quick Start Script
# This script automates setup and running of both backend and frontend

set -e

echo "================================"
echo "🧘 Ekam Everyday - Quick Start"
echo "================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js v$(node -v) found"
echo ""

# Check if MongoDB is running
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB not found. Make sure it's running:"
    echo "   Windows: mongod"
    echo "   macOS: brew services start mongodb-community"
    echo ""
fi

# Backend Setup
echo "📦 Setting up Backend..."
cd backend

if [ ! -d "node_modules" ]; then
    echo "  Installing dependencies..."
    npm install
fi

if [ ! -f ".env" ]; then
    echo "  Creating .env file..."
    cp .env.example .env
    echo "  ℹ️  Edit backend/.env if needed (MONGO_URI, JWT_SECRET)"
fi

# Ask if user wants to seed database
read -p "  Seed database with sample data? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "  🌱 Seeding database..."
    npm run seed
    echo "  ✓ Database seeded with test accounts"
fi

cd ..
echo "✓ Backend setup complete"
echo ""

# Frontend Setup
echo "📦 Setting up Frontend..."
cd frontend

if [ ! -d "node_modules" ]; then
    echo "  Installing dependencies..."
    npm install
fi

cd ..
echo "✓ Frontend setup complete"
echo ""

# Start Services
echo "🚀 Starting services..."
echo ""
echo "Starting Backend (port 5000)..."
cd backend
npm run dev &
BACKEND_PID=$!

sleep 3

echo ""
echo "Starting Frontend (port 5173)..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

sleep 3

echo ""
echo "================================"
echo "✓ Ekam Everyday is running!"
echo "================================"
echo ""
echo "Frontend: http://localhost:5173"
echo "Backend:  http://localhost:5000"
echo ""
echo "Test Credentials:"
echo "  Admin:  admin@example.com / Admin@123"
echo "  User:   user@example.com / User@123"
echo ""
echo "Press Ctrl+C to stop services"
echo ""

# Keep script running
wait $BACKEND_PID $FRONTEND_PID
