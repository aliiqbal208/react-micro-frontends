#!/bin/bash

# Micro-Frontend Platform Stop Script
# This script stops all running development servers

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${BLUE}[STOP]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Function to stop processes on specific ports
stop_port() {
    local port=$1
    local service=$2
    
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
        print_status "Stopping $service on port $port..."
        lsof -ti:$port | xargs kill -9 2>/dev/null || true
        sleep 1
        if ! lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
            print_success "$service stopped"
        else
            print_warning "Failed to stop $service"
        fi
    fi
}

echo ""
echo "🛑 Stopping Micro-Frontend Platform..."
echo "================================================"
echo ""

# Stop all webpack dev servers
print_status "Stopping all webpack development servers..."
pkill -f "webpack serve" 2>/dev/null || true

# Stop specific services
stop_port 9000 "Shell App"
stop_port 3001 "Dashboard"
stop_port 3002 "Products"
stop_port 3003 "Settings"
stop_port 4000 "Shared Module"

# Stop any remaining node processes related to the project
print_status "Cleaning up remaining processes..."
pkill -f "micro-frontends" 2>/dev/null || true

echo ""
print_success "All services stopped successfully"
echo "================================================"
echo ""