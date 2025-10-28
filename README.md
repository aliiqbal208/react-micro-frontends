# Single-SPA Micro-Frontend POC

A complete proof-of-concept demonstrating micro-frontend architecture using Single-SPA, featuring multiple independent React applications working together as a unified experience.

![Micro-Frontend Architecture](https://img.shields.io/badge/Architecture-Micro--Frontend-blue)
![Framework](https://img.shields.io/badge/Framework-Single--SPA-green)
![Module Loader](https://img.shields.io/badge/Module%20Loader-SystemJS-orange)

## 🏗️ Architecture Overview

This POC demonstrates a complete micro-frontend setup with:

- **Root Config (Shell)**: Orchestrates all micro-frontends, handles routing, authentication, and shared state
- **App Dashboard**: User dashboard with statistics and activity feed
- **App Products**: Product catalog with listing and detail pages
- **App Settings**: User preferences and settings management
- **Shared Utils**: Common utilities, event bus, and state management

```
┌─────────────────────────────────────────────────────────┐
│                    Root Config (Port 9000)              │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Single-SPA + SystemJS + Authentication          │  │
│  └──────────────────────────────────────────────────┘  │
└────────────┬────────────────┬────────────────┬─────────┘
             │                │                │
    ┌────────▼──────┐ ┌──────▼──────┐ ┌──────▼──────┐
    │   Dashboard   │ │   Products   │ │  Settings   │
    │  (Port 3001)  │ │ (Port 3002)  │ │ (Port 3003) │
    └───────────────┘ └──────────────┘ └─────────────┘
                      │
             ┌────────▼────────┐
             │  Shared Utils   │
             │  (Port 4000)    │
             └─────────────────┘
```

## ✨ Features

### Core Functionality
- ✅ **Seamless Navigation**: Navigate between micro-apps without page reload
- ✅ **Authentication**: Mock authentication service with login/logout
- ✅ **Shared State**: User data and theme shared across all apps
- ✅ **Theme Toggle**: Dark/light mode that applies globally
- ✅ **Lazy Loading**: Apps only load when their routes are accessed
- ✅ **Error Boundaries**: Isolated error handling for each micro-app
- ✅ **Hot Reload**: Development mode with HMR for all apps

### Micro-Apps
1. **Dashboard** (`/` or `/dashboard`)
   - User statistics and metrics
   - Recent activity feed
   - Quick action links
   - User information display

2. **Products** (`/products`)
   - Product catalog with search
   - Category filtering
   - Product detail pages
   - Responsive grid layout

3. **Settings** (`/settings`)
   - Notification preferences
   - Privacy settings
   - Language and timezone
   - Theme customization

### Shared Capabilities
- **Event Bus**: Inter-app communication
- **State Manager**: Global state management
- **Utility Functions**: Common helpers (formatting, validation, storage, etc.)

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn
- Modern browser with ES6+ support

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd micro-frontends
   ```

2. **Install all dependencies:**
   ```bash
   # Install all dependencies for all apps
   npm run install:all
   ```

3. **Start all applications:**
   ```bash
   # Start all apps in development mode
   npm start
   ```

4. **Open your browser:**
   ```
   http://localhost:9000
   ```

### Individual App Commands

If you prefer to run apps individually:

```bash
# Root config (Shell)
cd root-config && npm install && npm start

# Dashboard
cd app-dashboard && npm install && npm start

# Products
cd app-products && npm install && npm start

# Settings
cd app-settings && npm install && npm start

# Shared Utils
cd shared-utils && npm install && npm start
```

## 📁 Project Structure

```
micro-frontends/
├── root-config/                 # Shell application
│   ├── src/
│   │   ├── index.ejs           # HTML template with import map
│   │   ├── root-config.js      # Single-SPA orchestration
│   │   └── auth.js             # Mock authentication service
│   ├── webpack.config.js
│   └── package.json
│
├── app-dashboard/               # Dashboard micro-app
│   ├── src/
│   │   ├── App.jsx             # Main component
│   │   ├── index.js            # Single-SPA lifecycle
│   │   └── styles.css
│   ├── webpack.config.js
│   └── package.json
│
├── app-products/                # Products micro-app
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── styles.css
│   ├── webpack.config.js
│   └── package.json
│
├── app-settings/                # Settings micro-app
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── styles.css
│   ├── webpack.config.js
│   └── package.json
│
├── shared-utils/                # Shared utilities
│   ├── src/
│   │   ├── eventBus.js         # Event bus for inter-app communication
│   │   ├── stateManager.js     # Global state management
│   │   ├── utils.js            # Utility functions
│   │   └── index.js
│   ├── webpack.config.js
│   └── package.json
│
├── package.json                 # Root package with helper scripts
└── README.md
```

## 🔧 Configuration

### Import Map (SystemJS)

The import map in `root-config/src/index.ejs` defines how modules are loaded:

```javascript
{
  "imports": {
    "single-spa": "https://cdn.jsdelivr.net/npm/single-spa@5.9.5/...",
    "react": "https://cdn.jsdelivr.net/npm/react@18.2.0/...",
    "react-dom": "https://cdn.jsdelivr.net/npm/react-dom@18.2.0/...",
    "@micro-frontends/root-config": "//localhost:9000/root-config.js",
    "@micro-frontends/dashboard": "//localhost:3001/micro-frontends-dashboard.js",
    "@micro-frontends/products": "//localhost:3002/micro-frontends-products.js",
    "@micro-frontends/settings": "//localhost:3003/micro-frontends-settings.js",
    "@micro-frontends/shared-utils": "//localhost:4000/micro-frontends-shared-utils.js"
  }
}
```

### Port Configuration

- **Root Config**: `9000`
- **Dashboard**: `3001`
- **Products**: `3002`
- **Settings**: `3003`
- **Shared Utils**: `4000`

## 💡 Key Concepts

### Single-SPA Lifecycle

Each micro-app exports three lifecycle functions:

```javascript
export const { bootstrap, mount, unmount } = lifecycles;
```

- **bootstrap**: Initialize the app (runs once)
- **mount**: Render the app when route is active
- **unmount**: Clean up when route becomes inactive

### Shared Dependencies

React and React-DOM are loaded from CDN and shared across all apps to avoid duplication:

```javascript
externals: ['react', 'react-dom', 'single-spa']
```

### Authentication Flow

1. User clicks "Login" in navigation
2. Modal appears (accepts any username/password)
3. Auth service stores user in localStorage
4. All apps receive auth state update via listeners
5. Protected routes become accessible

### Theme Management

1. Theme toggle button in navigation
2. Updates body class (`light-theme` / `dark-theme`)
3. Saves preference to localStorage
4. Dispatches `theme-changed` event
5. All micro-apps listen and update their styling

### Inter-App Communication

Using the event bus from shared-utils:

```javascript
// In one app
eventBus.emit('product-selected', { id: 123 });

// In another app
eventBus.on('product-selected', (data) => {
  console.log('Product selected:', data.id);
});
```

## 🎯 Learning Objectives

By exploring this POC, you'll understand:

1. **Module Federation**: How SystemJS loads remote modules dynamically
2. **Application Orchestration**: How Single-SPA manages app lifecycle
3. **Shared State**: Techniques for cross-app communication
4. **Independent Deployment**: Each app can be developed/deployed separately
5. **Build Configuration**: Webpack setup for micro-frontends
6. **Development Workflow**: Running multiple apps concurrently

## 🛠️ Development

### Adding a New Micro-Frontend

1. Create new directory (e.g., `app-orders`)
2. Set up webpack config with SystemJS output
3. Create Single-SPA lifecycle exports
4. Add to import map in `root-config/src/index.ejs`
5. Add route in the layout template

### Debugging

- Open browser DevTools
- Check Console for errors
- Use React DevTools for component inspection
- Network tab shows module loading
- Single-SPA DevTools extension (optional)

### Hot Reload

All apps support hot module replacement (HMR):
- Changes to React components update instantly
- No need to restart dev servers
- State is preserved when possible

## 📦 Production Build

Build all applications:

```bash
npm run build:all
```

Individual builds:

```bash
cd root-config && npm run build
cd app-dashboard && npm run build
cd app-products && npm run build
cd app-settings && npm run build
cd shared-utils && npm run build
```

## 🎨 Customization

### Styling
- Each app has its own `styles.css`
- Theme variables defined in root config
- CSS is scoped to each micro-app

### Adding Features
- **New route**: Update layout template in `index.ejs`
- **New shared utility**: Add to `shared-utils/src/utils.js`
- **New state**: Use StateManager in shared-utils

## 🐛 Troubleshooting

### Apps not loading
- Check all dev servers are running (ports 9000, 3001, 3002, 3003, 4000)
- Verify import map URLs in browser DevTools
- Check for CORS errors

### Navigation not working
- Ensure Single-SPA layout is correctly defined
- Check route paths match activity functions
- Verify apps are registered correctly

### Authentication issues
- Clear localStorage: `localStorage.clear()`
- Check authService is available globally
- Verify listeners are set up in micro-apps

### Theme not applying
- Check body class is set correctly
- Verify event listeners for theme-changed
- Ensure CSS includes dark/light theme styles

## 📚 Resources

- [Single-SPA Documentation](https://single-spa.js.org/)
- [SystemJS Documentation](https://github.com/systemjs/systemjs)
- [Webpack Module Federation](https://webpack.js.org/concepts/module-federation/)

## 🎓 Next Steps

To extend this POC:

1. **Add i18n support** with react-i18next
2. **Implement shared component library** with Storybook
3. **Add monitoring** with Sentry or similar
4. **Create developer toolbar** showing active micro-app
5. **Add loading indicators** for lazy-loaded apps
6. **Implement CI/CD pipeline** for independent deployments
7. **Add E2E tests** with Cypress or Playwright

## 📝 License

This is a proof-of-concept for educational purposes.

## 🤝 Contributing

This is a learning POC. Feel free to fork and experiment!

---

**Happy Micro-Fronting! 🚀**
