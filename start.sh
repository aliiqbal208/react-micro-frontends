#!/bin/bash

# Micro-Frontend POC Start Script
# This script starts all applications concurrently

echo "🚀 Starting Micro-Frontend POC..."
echo ""
echo "Starting all services:"
echo "  - Root Config    (http://localhost:9000)"
echo "  - Dashboard      (http://localhost:3001)"
echo "  - Products       (http://localhost:3002)"
echo "  - Settings       (http://localhost:3003)"
echo "  - Shared Utils   (http://localhost:4000)"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Start all services using npm script
npm start
