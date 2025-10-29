# Micro-Frontend Platform# Single-SPA Micro-Frontend with Module Federation



A modern, production-ready micro-frontend platform built with **Module Federation** and **Single-SPA**. This platform demonstrates how to build scalable, independently deployable front-end applications that work together seamlessly.A micro-frontend architecture using Single-SPA orchestration with Webpack Module Federation for intelligent dependency sharing and React applications with Redux state management.



## 🏗️ Architecture## 🏗️ Architecture



```This project consists of:

┌─────────────────────────────────────────────────────────────────┐

│                        Shell Application                        │- **Root Config** (Port 9000) - Shell app that orchestrates routing and authentication

│                     (http://localhost:9000)                     │- **Dashboard** (Port 3001) - User dashboard with statistics and activity

│  ┌─────────────────────────────────────────────────────────┐   │- **Products** (Port 3002) - Product catalog with search and filtering

│  │  Navigation • Authentication • Layout • Routing        │   │- **Settings** (Port 3003) - User preferences and settings

│  └─────────────────────────────────────────────────────────┘   │- **Shared Utils** (Port 4000) - Redux store and common utilities

├─────────────────────────────────────────────────────────────────┤

│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐ │## ✨ Features

│  │ Dashboard   │  │  Products   │  │  Settings   │  │ Shared  │ │

│  │   :3001     │  │    :3002    │  │    :3003    │  │  :4000  │ │- ✅ Seamless navigation between micro-apps without page reload

│  │             │  │             │  │             │  │         │ │- ✅ Mock authentication with login/logout

│  │ Analytics   │  │ Catalog     │  │ User Prefs  │  │ Redux   │ │- ✅ Redux global state management (user, theme, cart)

│  │ Overview    │  │ Management  │  │ Themes      │  │ Utils   │ │- ✅ Dark/light theme toggle

│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘ │- ✅ Lazy loading of micro-apps

└─────────────────────────────────────────────────────────────────┘- ✅ Error boundaries for isolated error handling

```- ✅ Hot module replacement (HMR) in development



## 🚀 Quick Start## 🚀 Quick Start



### Prerequisites**Prerequisites:** Node.js 16+ and npm

- Node.js 16+ 

- npm 8+```bash

# Install dependencies for all apps

### Installationnpm run install:all

```bash

# Clone and install all dependencies# Start all applications

git clone <repository-url>npm start

cd micro-frontends

npm run install:all# Open browser

```open http://localhost:9000

```

### Development

```bash### Login Credentials

# Start all applicationsUse any username and password to login (mock authentication).

npm start

# or ## 📁 Project Structure

./start.sh

```

# Navigate to http://localhost:9000micro-frontends/

```├── root-config/           # Shell app (Single-SPA orchestration)

├── app-dashboard/         # Dashboard micro-app

## 📁 Project Structure├── app-products/          # Products micro-app

├── app-settings/          # Settings micro-app

```├── shared-utils/          # Redux store + utilities

micro-frontends/│   └── src/redux/slices/  # userSlice, themeSlice, cartSlice

├── 📁 shell/                    # Host application (Shell)└── package.json           # Root scripts (install:all, start, build:all)

│   ├── src/```

│   │   ├── bootstrap.js         # Module Federation bootstrap

│   │   ├── root-config.js       # Single-SPA configuration## 🔧 Technology Stack

│   │   ├── auth.js             # Authentication service

│   │   └── index.ejs           # HTML template- **Single-SPA** - Micro-frontend orchestration

│   └── webpack.config.js        # Module Federation host config- **Webpack Module Federation** - Smart dependency sharing & version negotiation

├── 📁 dashboard/               # Dashboard micro-frontend- **React 18** - UI framework (singleton shared across all apps)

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