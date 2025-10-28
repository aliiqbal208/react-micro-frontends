# Micro-Frontend POC - Quick Start Guide

## First Time Setup

### 1. Install Dependencies

**Option A: Using the setup script (Recommended)**
```bash
chmod +x setup.sh
./setup.sh
```

**Option B: Using npm**
```bash
npm run install:all
```

**Option C: Manual installation**
```bash
cd root-config && npm install && cd ..
cd app-dashboard && npm install && cd ..
cd app-products && npm install && cd ..
cd app-settings && npm install && cd ..
cd shared-utils && npm install && cd ..
```

### 2. Start All Applications

**Option A: Using the start script**
```bash
chmod +x start.sh
./start.sh
```

**Option B: Using npm**
```bash
npm start
```

**Option C: Manual start (in separate terminals)**
```bash
# Terminal 1
cd root-config && npm start

# Terminal 2
cd app-dashboard && npm start

# Terminal 3
cd app-products && npm start

# Terminal 4
cd app-settings && npm start

# Terminal 5
cd shared-utils && npm start
```

### 3. Open Application

Navigate to: **http://localhost:9000**

## 🎯 What to Try

### 1. Authentication
- Click "Login" button in the navigation
- Enter any username/password (e.g., username: `demo`, password: `demo`)
- See how user information appears across all apps

### 2. Navigation
- Click between Dashboard, Products, and Settings
- Notice: **NO page reload** - apps mount/unmount seamlessly
- Check browser DevTools Network tab to see lazy loading

### 3. Theme Toggle
- Click "🌓 Toggle Theme" in navigation
- Watch all apps switch themes simultaneously
- Theme persists in localStorage across sessions

### 4. Product Browsing
- Go to Products page
- Use search to filter products
- Click category filters
- Click "View Details" on any product
- Return to list with "Back" button

### 5. Settings Management
- Go to Settings page
- Toggle notification preferences
- Change language/timezone/date format
- Click "Save Changes" to persist
- Click "Reset to Defaults" to restore

### 6. Shared State
- Notice user info appears on Dashboard
- Same user data shown in Settings
- Logout updates all apps simultaneously

## 🔍 Development Tips

### Hot Reload
- Make changes to any React component
- Save the file
- Browser updates automatically without refresh
- State is preserved when possible

### Debugging
- Open browser DevTools (F12)
- Console shows all micro-app logs
- Network tab shows SystemJS module loading
- React DevTools works for each micro-app

### Check If Everything Is Running

Visit these URLs to verify each service:
- Root Config: http://localhost:9000
- Dashboard: http://localhost:3001/micro-frontends-dashboard.js
- Products: http://localhost:3002/micro-frontends-products.js
- Settings: http://localhost:3003/micro-frontends-settings.js
- Shared Utils: http://localhost:4000/micro-frontends-shared-utils.js

## 📝 Ports Reference

| Service | Port | Purpose |
|---------|------|---------|
| Root Config | 9000 | Main application shell |
| Dashboard | 3001 | Dashboard micro-app |
| Products | 3002 | Products micro-app |
| Settings | 3003 | Settings micro-app |
| Shared Utils | 4000 | Shared utilities library |

## 🛑 Stopping Applications

Press `Ctrl + C` in the terminal where npm start is running.

All services will stop together.

## 🧹 Cleanup

Remove all dependencies and builds:
```bash
npm run clean
```

## ⚠️ Troubleshooting

### Problem: Apps not loading
**Solution**: Ensure all 5 dev servers are running. Check terminal output.

### Problem: CORS errors
**Solution**: Webpack dev servers are configured with CORS headers. Restart servers.

### Problem: Port already in use
**Solution**: Kill process using the port or change port in webpack.config.js

```bash
# Find and kill process on port (e.g., 9000)
lsof -ti:9000 | xargs kill -9
```

### Problem: Module not found
**Solution**: Run `npm run install:all` again to ensure all dependencies are installed.

### Problem: White screen
**Solution**: 
1. Check browser console for errors
2. Verify all services are running
3. Clear browser cache and localStorage
4. Restart all services

## 🎓 Next Steps

1. **Explore the Code**
   - Start with `root-config/src/root-config.js`
   - Check Single-SPA lifecycle in each app's `src/index.js`
   - Review shared utilities in `shared-utils/src/`

2. **Make Changes**
   - Modify a component in any app
   - Add a new route
   - Create a shared utility function
   - Customize the theme colors

3. **Learn More**
   - Read the main README.md
   - Check Single-SPA documentation
   - Experiment with inter-app communication

## 📚 File Overview

```
Key files to understand:

root-config/src/index.ejs
  → Import map and HTML template

root-config/src/root-config.js
  → Single-SPA application registration

root-config/src/auth.js
  → Authentication service

app-*/src/index.js
  → Single-SPA lifecycle exports

app-*/src/App.jsx
  → Main React component

shared-utils/src/eventBus.js
  → Inter-app communication

shared-utils/src/stateManager.js
  → Global state management
```

---

**You're all set! Happy coding! 🚀**
