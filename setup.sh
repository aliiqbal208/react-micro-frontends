#!/bin/bash

# Micro-Frontend Platform Setup Script
# This script handles complete project initialization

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
    echo -e "${BLUE}[SETUP]${NC} $1"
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

# Function to check prerequisites
check_prerequisites() {
    print_status "Checking prerequisites..."
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed"
        echo "Please install Node.js 16+ from https://nodejs.org/"
        exit 1
    fi
    
    node_version=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$node_version" -lt 16 ]; then
        print_error "Node.js version 16+ is required. Current version: $(node -v)"
        exit 1
    fi
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed"
        exit 1
    fi
    
    print_success "Node.js $(node -v) and npm $(npm -v) are available"
}

# Function to install dependencies for a specific app
install_app_deps() {
    local dir=$1
    local name=$2
    local emoji=$3
    
    if [ -d "$dir" ]; then
        print_status "Installing dependencies for $name..."
        cd "$dir" || exit 1
        
        # Check if package.json exists
        if [ ! -f "package.json" ]; then
            print_error "No package.json found in $dir"
            cd ..
            return 1
        fi
        
        # Install dependencies
        npm install --silent
        cd ..
        print_success "$emoji $name dependencies installed"
    else
        print_warning "Directory $dir not found, skipping $name"
    fi
}

# Function to create necessary directories
create_directories() {
    print_status "Creating necessary directories..."
    
    for dir in "shell/dist" "dashboard/dist" "products/dist" "settings/dist" "shared/dist"; do
        mkdir -p "$dir"
    done
    
    print_success "Distribution directories created"
}

# Function to validate installation
validate_installation() {
    print_status "Validating installation..."
    
    local errors=0
    
    for dir in "shell" "dashboard" "products" "settings" "shared"; do
        if [ ! -d "$dir/node_modules" ]; then
            print_error "Missing node_modules in $dir"
            errors=$((errors + 1))
        fi
    done
    
    if [ $errors -eq 0 ]; then
        print_success "All dependencies installed successfully"
        return 0
    else
        print_error "Installation validation failed with $errors errors"
        return 1
    fi
}

# Function to display post-installation instructions
show_instructions() {
    echo ""
    echo "=================================================================="
    echo "🎉 ${GREEN}Micro-Frontend Platform Setup Complete!${NC}"
    echo "=================================================================="
    echo ""
    echo "📋 ${YELLOW}Next Steps:${NC}"
    echo ""
    echo "  1. Start the development environment:"
    echo "     ${CYAN}./start.sh${NC}"
    echo ""
    echo "  2. Open your browser and navigate to:"
    echo "     ${CYAN}http://localhost:9000${NC}"
    echo ""
    echo "📚 ${YELLOW}Available Commands:${NC}"
    echo ""
    echo "  ${CYAN}npm start${NC}              - Start all applications"
    echo "  ${CYAN}npm run build:all${NC}      - Build all applications for production"
    echo "  ${CYAN}npm run clean${NC}          - Clean all dependencies and builds"
    echo "  ${CYAN}./start.sh${NC}             - Enhanced development startup"
    echo ""
    echo "🏗️ ${YELLOW}Project Structure:${NC}"
    echo ""
    echo "  ${CYAN}shell/${NC}                 - Host application (Port 9000)"
    echo "  ${CYAN}dashboard/${NC}             - Dashboard micro-app (Port 3001)"
    echo "  ${CYAN}products/${NC}              - Products micro-app (Port 3002)"
    echo "  ${CYAN}settings/${NC}              - Settings micro-app (Port 3003)"
    echo "  ${CYAN}shared/${NC}                - Shared utilities & Redux (Port 4000)"
    echo ""
    echo "📖 ${YELLOW}Documentation:${NC} Check README.md for detailed information"
    echo ""
    echo "=================================================================="
}

# Main execution
main() {
    echo ""
    echo "🔧 ${PURPLE}Micro-Frontend Platform${NC} - Initial Setup"
    echo "=================================================================="
    echo ""
    
    # Check prerequisites
    check_prerequisites
    
    # Create directories
    create_directories
    
    # Install root dependencies first
    print_status "Installing root package manager dependencies..."
    npm install --silent
    print_success "🔧 Root dependencies installed"
    
    echo ""
    print_status "Installing application dependencies..."
    echo ""
    
    # Install dependencies for each application
    install_app_deps "shell" "Shell Application" "🏠"
    install_app_deps "dashboard" "Dashboard" "📊"
    install_app_deps "products" "Products" "🛍️"
    install_app_deps "settings" "Settings" "⚙️"
    install_app_deps "shared" "Shared Module" "🔧"
    
    echo ""
    
    # Validate installation
    if validate_installation; then
        show_instructions
    else
        print_error "Setup failed. Please check the errors above and try again."
        exit 1
    fi
}

# Run main function
main "$@"
echo ""
