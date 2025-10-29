#!/bin/bash

# Micro-Frontend Platform Start Script
# This script provides a complete development environment startup

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if a port is in use
check_port() {
    local port=$1
    local service=$2
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
        print_warning "Port $port is already in use (needed for $service)"
        print_status "Attempting to free port $port..."
        lsof -ti:$port | xargs kill -9 2>/dev/null || true
        sleep 1
        if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
            print_error "Failed to free port $port. Please manually stop the process using this port."
            exit 1
        else
            print_success "Port $port is now available"
        fi
    fi
}

# Function to check if node_modules exist
check_dependencies() {
    local missing_deps=()
    
    for dir in "." "shell" "dashboard" "products" "settings" "shared"; do
        if [ ! -d "$dir/node_modules" ]; then
            missing_deps+=("$dir")
        fi
    done
    
    if [ ${#missing_deps[@]} -ne 0 ]; then
        print_warning "Missing dependencies in: ${missing_deps[*]}"
        print_status "Installing dependencies..."
        npm run install:all
        print_success "Dependencies installed successfully"
    fi
}

# Function to cleanup on exit
cleanup() {
    print_status "Shutting down all services..."
    # Kill all webpack-dev-server processes
    pkill -f "webpack serve" 2>/dev/null || true
    # Kill specific port processes
    for port in 9000 3001 3002 3003 4000; do
        lsof -ti:$port | xargs kill -9 2>/dev/null || true
    done
    print_success "All services stopped"
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Main execution
main() {
    echo ""
    echo "🚀 ${PURPLE}Micro-Frontend Platform${NC} - Development Environment"
    echo "=================================================================="
    echo ""
    
    # Check Node.js version
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 16+ and try again."
        exit 1
    fi
    
    node_version=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$node_version" -lt 16 ]; then
        print_error "Node.js version 16+ is required. Current version: $(node -v)"
        exit 1
    fi
    
    print_success "Node.js version: $(node -v)"
    
    # Check and install dependencies
    print_status "Checking dependencies..."
    check_dependencies
    
    # Check ports availability
    print_status "Checking port availability..."
    check_port 9000 "Shell App"
    check_port 3001 "Dashboard"
    check_port 3002 "Products"
    check_port 3003 "Settings"
    check_port 4000 "Shared Module"
    
    print_success "All ports are available"
    echo ""
    
    print_status "Starting all services:"
    echo "  ${CYAN}🏠 Shell App      ${NC}→ http://localhost:9000"
    echo "  ${GREEN}📊 Dashboard      ${NC}→ http://localhost:3001"
    echo "  ${YELLOW}🛍️  Products       ${NC}→ http://localhost:3002"
    echo "  ${PURPLE}⚙️  Settings       ${NC}→ http://localhost:3003"
    echo "  ${BLUE}🔧 Shared Module  ${NC}→ http://localhost:4000"
    echo ""
    echo "📝 ${YELLOW}Press Ctrl+C to stop all services${NC}"
    echo "🌐 ${GREEN}Navigate to http://localhost:9000 to access the application${NC}"
    echo ""
    echo "=================================================================="
    echo ""
    
    # Start all services using npm script
    npm start
}

# Run main function
main "$@"
