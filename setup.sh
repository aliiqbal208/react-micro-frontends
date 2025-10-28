#!/bin/bash

# Micro-Frontend POC Setup Script
# This script installs dependencies for all applications

echo "🚀 Setting up Micro-Frontend POC..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to install dependencies
install_deps() {
  local dir=$1
  local name=$2
  
  echo -e "${BLUE}📦 Installing dependencies for ${name}...${NC}"
  cd "$dir" || exit
  npm install
  cd - > /dev/null || exit
  echo -e "${GREEN}✓ ${name} dependencies installed${NC}"
  echo ""
}

# Install root dependencies
echo -e "${YELLOW}Installing root package manager...${NC}"
npm install
echo ""

# Install all micro-frontend dependencies
install_deps "root-config" "Root Config"
install_deps "app-dashboard" "Dashboard App"
install_deps "app-products" "Products App"
install_deps "app-settings" "Settings App"
install_deps "shared-utils" "Shared Utils"

echo -e "${GREEN}✅ All dependencies installed successfully!${NC}"
echo ""
echo -e "${BLUE}To start all applications, run:${NC}"
echo -e "  ${YELLOW}npm start${NC}"
echo ""
echo -e "${BLUE}Then open your browser to:${NC}"
echo -e "  ${YELLOW}http://localhost:9000${NC}"
echo ""
echo -e "Happy coding! 🎉"
