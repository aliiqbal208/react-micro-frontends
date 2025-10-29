# Micro-Frontend Platform

Modern, production-ready micro-frontend architecture built with **Webpack Module Federation**, **single-spa**, **React 18**, and **Redux Toolkit**. The platform demonstrates scalable, independently deployable feature applications with shared state, unified auth, and seamless client-side navigation.

## 🏗️ High-Level Architecture

Shell (host) orchestrates routes and authentication, dynamically loading remote micro-frontends (Dashboard, Products, Settings) and a Shared utilities remote that exposes the global Redux store, slices, hooks, and common helpers.

```
┌────────────────────────────────────────────────────────────────────┐
│                              Shell (9000)                          │
│   Navigation • AuthService • single-spa layout • History API       │
├────────────────────────────────────────────────────────────────────┤
│  Dashboard (3001)   Products (3002)   Settings (3003)   Shared (4000) │
│    React App          React App         React App        Redux Store │
│    Feature UI         Catalog UI        Prefs/Themes     Slices/Hooks│
└────────────────────────────────────────────────────────────────────┘
```

Key Concepts:
- Runtime composition via Module Federation (no build-time hard coupling)
- Single Redux store singleton shared across all MFEs
- Auth events propagate state (login/logout sync)
- Client-side navigation interception (no full reload flicker)
- Deep-link stability with `historyApiFallback` + `pushState` + `popstate`

## ✨ Features
✅ Seamless navigation (client-side routing interception)
✅ Mock authentication (login/logout events + Redux sync)
✅ Shared global Redux Toolkit store (user, theme, cart)
✅ Dark/light theme toggle
✅ Lazy remote loading
✅ Hot Module Replacement (development)
✅ Module Federation singleton React/Redux

## 🚀 Quick Start

### Prerequisites
Node.js 16+ and npm 8+

### Installation & Run
```bash
git clone <repository-url>
cd micro-frontends
./setup.sh      # installs all dependencies & prints next steps
./start.sh      # starts all micro-frontends concurrently
open http://localhost:9000
```

### Login
Use any username + password (mock auth). AuthService persists user and dispatches `loginSuccess`.

## 📁 Project Structure
```
micro-frontends/
   shell/          # Host / orchestrator (single-spa + federation)
   dashboard/      # Dashboard remote
   products/       # Products remote
   settings/       # Settings remote
   shared/         # Shared Redux store + slices + hooks + utils
   root-config/    # Legacy/alternate orchestrator (optional)
   setup.sh        # Environment bootstrap script
   start.sh        # Multi-app run helper
   ARCHITECTURE.md # Extended diagrams (if provided)
```

### Port Allocation
| App       | Port | URL                       |
|-----------|------|---------------------------|
| Shell     | 9000 | http://localhost:9000     |
| Dashboard | 3001 | http://localhost:3001     |
| Products  | 3002 | http://localhost:3002     |
| Settings  | 3003 | http://localhost:3003     |
| Shared    | 4000 | http://localhost:4000     |

## 💡 How It Works

### Single-SPA Lifecycle
Each remote exports lifecycle functions:
- `bootstrap` – one-time init
- `mount` – render when route active
- `unmount` – cleanup on route exit

### Module Federation Configuration (Example)
```javascript
new ModuleFederationPlugin({
   name: 'products',
   filename: 'remoteEntry.js',
   exposes: { './App': './src/index.js' },
   remotes: { shared: 'shared@http://localhost:4000/remoteEntry.js' },
   shared: {
      react: { singleton: true, requiredVersion: '^18.2.0' },
      'react-dom': { singleton: true },
      redux: { singleton: true },
      '@reduxjs/toolkit': { singleton: true },
      'react-redux': { singleton: true }
   }
});
```

### Dynamic Loading
Shell constructs routes using `single-spa-layout` and lazily imports each remote via Module Federation.

### Shared State with Redux
`shared` exposes a preconfigured store. Shell assigns:
```javascript
window.__REDUX_STORE__ = store;
window.authService = authService;
```
Remotes either consume via global reference or dynamic `import('shared/store')`.

## 🛠️ Development
Run all apps: `./start.sh` (or `npm start` if root script exists). Hot reload active for feature development.

Add a new micro-frontend (summary):
1. Create folder with webpack + federation config (unique port).
2. Expose lifecycle entry via `./src/index.js`.
3. Add remote mapping in shell webpack config.
4. Add `<route path="/new">` + `<application name="@micro-frontends/new">` to layout template.
5. Optionally expose slices/components in shared if cross-domain.

## 🔍 Troubleshooting
| Issue | Cause | Fix |
|-------|-------|-----|
| 404 on refresh | Missing history fallback | Add `historyApiFallback: true` to devServer |
| Script error / opaque overlay | Duplicate React copy | Ensure singleton `react` & `react-dom` shared |
| Redux not syncing | Different store instances | Import store from `shared` only; avoid reconfigure |
| Remote fails to load | Wrong remote name or URL | Verify webpack `remotes` mapping & port |
| Auth not updating UI | Not dispatching loginSuccess | Check AuthService + global store exposure |

Enable verbose debugging:
```javascript
window.__MF_DEBUG__ = true;
```

## 🚀 Future Improvements / Roadmap
| Area | Improvement | Value |
|------|-------------|-------|
| Navigation | Replace shell DOM nav with federated React NavBar | Unified styling & logic |
| Auth | Role-Based Access Control (RBAC) | Granular permissions |
| Observability | Event bus + analytics/tracing | Cross-MFE visibility |
| Performance | Prefetch remoteEntry + smarter code splitting | Faster interactive time |
| Error Handling | Per-remote error boundaries | Graceful degradation |
| Theming | Central design tokens remote | Consistent branding |
| Testing | Contract tests for exposed APIs | Prevent breaking changes |
| Deployment | CI matrix & independent versioning | Faster releases |
| Security | CSP + subresource integrity for remoteEntry | Supply chain hardening |
| State Layer | Introduce RTK Query for data fetch | Reduce boilerplate |
| Resilience | Timeout & circuit breakers around remote loads | Fail-fast behavior |

Suggested next step: Migrate navigation to React `NavBar` + add RBAC.

## 📚 Learning Resources
- [Module Federation Docs](https://webpack.js.org/concepts/module-federation/)
- [single-spa Docs](https://single-spa.js.org/)
- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [Micro-Frontends](https://micro-frontends.org/)

## 🤝 Contributing
1. Fork
2. Branch
3. Implement
4. Test across all remotes
5. PR

## 🧾 License
MIT (adjust as needed).

---
Built with ❤️ using Module Federation + single-spa.

│   ├── src/- **Redux Toolkit** - Global state management

│   │   ├── App.jsx             # Dashboard React app- **Webpack 5** - Build tool with Module Federation plugin

│   │   └── index.js            # Module Federation entry- **Babel** - JavaScript transpilation

│   └── webpack.config.js       # Remote configuration

├── 📁 products/                # Products micro-frontend### Port Allocation

│   ├── src/

│   │   ├── App.jsx             # Products React app| App | Port |

│   │   └── index.js            # Module Federation entry|-----|------|

│   └── webpack.config.js       # Remote configuration| Root Config | 9000 |

├── 📁 settings/                # Settings micro-frontend| Dashboard | 3001 |

│   ├── src/| Products | 3002 |

│   │   ├── App.jsx             # Settings React app| Settings | 3003 |

│   │   └── index.js            # Module Federation entry| Shared Utils | 4000 |

│   └── webpack.config.js       # Remote configuration

├── 📁 shared/                  # Shared utilities & state## 💡 How It Works

│   ├── src/

│   │   ├── redux/              # Shared Redux store### Single-SPA Lifecycle

│   │   │   ├── store.js        # Store configuration

│   │   │   ├── hooks.js        # Redux hooksEach micro-app exports lifecycle functions that Single-SPA orchestrates:

│   │   │   └── slices/         # Redux slices- `bootstrap` - Initialize the app (runs once)

│   │   │       ├── userSlice.js- `mount` - Render when route becomes active

│   │   │       ├── themeSlice.js- `unmount` - Clean up when route becomes inactive

│   │   │       └── cartSlice.js

│   │   └── utils.js            # Shared utilities### Module Federation Architecture

│   └── webpack.config.js       # Shared module configuration

├── webpack.config.base.js      # Base webpack configuration**Each micro-app is a Webpack Module Federation remote:**

├── package.json               # Root package configuration- Exposes its components via `remoteEntry.js`

└── start.sh                  # Development start script- Declares shared dependencies (React, Redux) with version requirements

```- Webpack automatically negotiates which version to load

- Singleton mode ensures one instance of React/Redux across all apps

## 🔧 Architecture Details

**Example: Products app exposes its lifecycle:**

### Module Federation Configuration```javascript

// webpack.config.js

Each micro-frontend is configured as either a **host** or **remote**:new ModuleFederationPlugin({

  name: 'products',

- **Shell (Host)**: Orchestrates all micro-frontends, handles routing and authentication  filename: 'remoteEntry.js',

- **Dashboard/Products/Settings (Remotes)**: Independent React applications  exposes: {

- **Shared (Remote)**: Common utilities, Redux store, and shared dependencies    './App': './src/index.js',

  },

### Key Features  shared: {

    react: { singleton: true, requiredVersion: '^18.2.0' },

✅ **Independent Development** - Each team can work on their micro-frontend independently      'react-redux': { singleton: true },

✅ **Shared State Management** - Redux store shared across all applications    },

✅ **Dynamic Loading** - Micro-frontends loaded on-demand  })

✅ **Authentication** - Centralized auth service with shared state  ```

✅ **Theme Support** - Global theming system  

✅ **Error Boundaries** - Graceful error handling  **Root config loads remotes dynamically:**

✅ **Hot Module Replacement** - Fast development experience  ```javascript

const applications = constructApplications({

### Technology Stack  routes,

  loadApp({ name }) {

- **Module Federation** - Runtime code sharing    const moduleMap = {

- **Single-SPA** - Micro-frontend orchestration      '@micro-frontends/products': () => import('products/App'),

- **React 18** - UI framework    };

- **Redux Toolkit** - State management    return moduleMap[name]();

- **Webpack 5** - Module bundling  },

- **Babel** - JavaScript transpilation});

```

## 🛠️ Development

### Shared State with Redux

### Adding a New Micro-Frontend

All micro-apps import the same Redux store from the federated `shared_utils` remote:

1. **Create the directory structure**:

```bash```javascript

mkdir new-appimport('shared_utils/store').then((module) => {

cd new-app  const store = module.default;

npm init -y  // All apps share this exact store instance

```});

```

2. **Install dependencies**:

```bashState updates propagate instantly across all mounted apps.

npm install react react-dom react-redux

npm install -D webpack webpack-cli webpack-dev-server babel-loader @babel/preset-react## 🛠️ Development

```

### Running Individual Apps

3. **Configure webpack** (see existing configs for reference)

```bash

4. **Update the shell's webpack config** to include the new remotecd root-config && npm start      # Port 9000

cd app-dashboard && npm start    # Port 3001

5. **Add routing** in `shell/src/root-config.js`cd app-products && npm start     # Port 3002

cd app-settings && npm start     # Port 3003

### Building for Productioncd shared-utils && npm start     # Port 4000

```

```bash

# Build all applications### Adding a New Micro-Frontend

npm run build:all

1. Create app directory with webpack config (libraryTarget: 'system')

# Build individual applications2. Export Single-SPA lifecycle functions (bootstrap, mount, unmount)

npm run build:shell3. Add to import map in `root-config/src/index.ejs`

npm run build:dashboard4. Update layout template with route configuration

npm run build:products

npm run build:settings## 📦 Production Build

npm run build:shared

``````bash

npm run build:all

### Available Scripts```



```bashThis builds all micro-apps with optimized production bundles.

# Installation

npm run install:all         # Install all dependencies## 🐛 Troubleshooting

npm run install:shell       # Install shell dependencies

npm run install:dashboard   # Install dashboard dependencies**Apps not loading?**

npm run install:products    # Install products dependencies- Ensure all dev servers are running on correct ports

npm run install:settings    # Install settings dependencies- Check import map URLs in browser DevTools > Network tab

npm run install:shared      # Install shared dependencies- Look for CORS errors in console



# Development**Theme/Auth not working?**

npm start                   # Start all applications- Clear localStorage: `localStorage.clear()`

npm run start:shell        # Start shell only- Refresh the page

npm run start:dashboard    # Start dashboard only- Check Redux DevTools for state updates

npm run start:products     # Start products only

npm run start:settings     # Start settings only## 📚 Resources

npm run start:shared       # Start shared module only

- [Single-SPA Documentation](https://single-spa.js.org/)

# Production- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)

npm run build:all          # Build all applications- [SystemJS Documentation](https://github.com/systemjs/systemjs)

npm run clean              # Clean all dist folders and node_modules

```## 📝 Additional Documentation



## 🌐 Ports- `ARCHITECTURE.md` - Detailed architecture diagrams and flow charts



| Application | Port | URL |---

|-------------|------|-----|

| Shell       | 9000 | http://localhost:9000 |Built with ❤️ for learning micro-frontend architecture

| Dashboard   | 3001 | http://localhost:3001 |
| Products    | 3002 | http://localhost:3002 |
| Settings    | 3003 | http://localhost:3003 |
| Shared      | 4000 | http://localhost:4000 |

## 🔍 Troubleshooting

### Common Issues

1. **"Shared module is not available for eager consumption"**
   - Ensure all imports use dynamic `import()` statements
   - Check that bootstrap.js is the webpack entry point

2. **Module Federation runtime errors**
   - Verify all remote applications are running
   - Check network connectivity between applications
   - Ensure remoteEntry.js files are accessible

3. **Redux state not syncing**
   - Verify shared module is properly configured
   - Check that all apps use the same Redux store instance

### Debug Mode

Enable verbose logging by setting:
```javascript
window.__MF_DEBUG__ = true;
```

## 📚 Learning Resources

- [Module Federation Documentation](https://webpack.js.org/concepts/module-federation/)
- [Single-SPA Documentation](https://single-spa.js.org/)
- [Micro-Frontends Best Practices](https://micro-frontends.org/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test across all micro-frontends
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

---

**Built with ❤️ using Module Federation and Single-SPA**