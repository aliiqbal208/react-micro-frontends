# Single-SPA Micro-Frontend POC

A complete micro-frontend architecture using Single-SPA with React applications, SystemJS module loading, and Redux state management.

## 🏗️ Architecture

This project consists of:

- **Root Config** (Port 9000) - Shell app that orchestrates routing and authentication
- **Dashboard** (Port 3001) - User dashboard with statistics and activity
- **Products** (Port 3002) - Product catalog with search and filtering
- **Settings** (Port 3003) - User preferences and settings
- **Shared Utils** (Port 4000) - Redux store and common utilities

## ✨ Features

- ✅ Seamless navigation between micro-apps without page reload
- ✅ Mock authentication with login/logout
- ✅ Redux global state management (user, theme, cart)
- ✅ Dark/light theme toggle
- ✅ Lazy loading of micro-apps
- ✅ Error boundaries for isolated error handling
- ✅ Hot module replacement (HMR) in development

## 🚀 Quick Start

**Prerequisites:** Node.js 16+ and npm

```bash
# Install dependencies for all apps
npm run install:all

# Start all applications
npm start

# Open browser
open http://localhost:9000
```

### Login Credentials
Use any username and password to login (mock authentication).

## 📁 Project Structure

```
micro-frontends/
├── root-config/           # Shell app (Single-SPA orchestration)
├── app-dashboard/         # Dashboard micro-app
├── app-products/          # Products micro-app
├── app-settings/          # Settings micro-app
├── shared-utils/          # Redux store + utilities
│   └── src/redux/slices/  # userSlice, themeSlice, cartSlice
└── package.json           # Root scripts (install:all, start, build:all)
```

## 🔧 Technology Stack

- **Single-SPA** - Micro-frontend orchestration
- **SystemJS** - Dynamic module loading
- **React 18** - UI framework (shared from CDN)
- **Redux Toolkit** - Global state management
- **Webpack 5** - Build tool with SystemJS output
- **Babel** - JavaScript transpilation

### Port Allocation

| App | Port |
|-----|------|
| Root Config | 9000 |
| Dashboard | 3001 |
| Products | 3002 |
| Settings | 3003 |
| Shared Utils | 4000 |

## 💡 How It Works

### Single-SPA Lifecycle

Each micro-app exports lifecycle functions that Single-SPA orchestrates:
- `bootstrap` - Initialize the app (runs once)
- `mount` - Render when route becomes active
- `unmount` - Clean up when route becomes inactive

### Shared State with Redux

All micro-apps share the same Redux store instance loaded via SystemJS:

```javascript
import { useSelector, useDispatch } from 'react-redux';

function MyComponent() {
  const user = useSelector(state => state.user.currentUser);
  const theme = useSelector(state => state.theme.mode);
  const dispatch = useDispatch();
  
  // State updates are automatically reflected across all apps
}
```

### Module Loading

SystemJS dynamically loads micro-apps as independent modules. React and Redux are loaded once from CDN and shared across all apps to prevent duplication.

## 🛠️ Development

### Running Individual Apps

```bash
cd root-config && npm start      # Port 9000
cd app-dashboard && npm start    # Port 3001
cd app-products && npm start     # Port 3002
cd app-settings && npm start     # Port 3003
cd shared-utils && npm start     # Port 4000
```

### Adding a New Micro-Frontend

1. Create app directory with webpack config (libraryTarget: 'system')
2. Export Single-SPA lifecycle functions (bootstrap, mount, unmount)
3. Add to import map in `root-config/src/index.ejs`
4. Update layout template with route configuration

## 📦 Production Build

```bash
npm run build:all
```

This builds all micro-apps with optimized production bundles.

## 🐛 Troubleshooting

**Apps not loading?**
- Ensure all dev servers are running on correct ports
- Check import map URLs in browser DevTools > Network tab
- Look for CORS errors in console

**Theme/Auth not working?**
- Clear localStorage: `localStorage.clear()`
- Refresh the page
- Check Redux DevTools for state updates

## 📚 Resources

- [Single-SPA Documentation](https://single-spa.js.org/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [SystemJS Documentation](https://github.com/systemjs/systemjs)

## 📝 Additional Documentation

- `ARCHITECTURE.md` - Detailed architecture diagrams and flow charts

---

Built with ❤️ for learning micro-frontend architecture
