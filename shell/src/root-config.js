// Root config without top-level imports for Module Federation compatibility

// Initialize the application
async function initializeApp() {
  try {
    console.log('[App] Initializing micro-frontend application...');
    
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve));
    }
    
    // Dynamic imports for all modules
    const [singleSpaModule, singleSpaLayoutModule, authModule] = await Promise.all([
      import('single-spa'),
      import('single-spa-layout'),
      import('./auth.js')
    ]);
    
    console.log('[App] Core modules loaded');
    
    // Extract functions from modules
    const { registerApplication, start, addErrorHandler } = singleSpaModule;
    const { constructApplications, constructRoutes, constructLayoutEngine } = singleSpaLayoutModule;
    const { authService } = authModule;
    
    // Initialize theme first
    initializeTheme();
    
    // Load shared Redux utilities
    console.log('[App] Loading shared Redux utilities...');
    const [storeModule, themeModule, userModule] = await Promise.all([
      import('shared/store'),
      import('shared/slices/themeSlice.js'),
      import('shared/slices/userSlice.js')
    ]);
    
    const store = storeModule.default;
    const { toggleTheme, setTheme } = themeModule;
    const { loginSuccess, logout } = userModule;
    
    console.log('[App] Redux store loaded');
    
    // Make store globally available
    window.__REDUX_STORE__ = store;
    window.authService = authService;
    
    // Subscribe to theme changes from Redux
    store.subscribe(() => {
      const state = store.getState();
      const theme = state.theme.mode;
      document.body.classList.remove('light-theme', 'dark-theme');
      document.body.classList.add(`${theme}-theme`);
    });
    
    // Initialize theme from Redux state
    const currentTheme = store.getState().theme.mode;
    document.body.classList.remove('light-theme', 'dark-theme');
    document.body.classList.add(`${currentTheme}-theme`);
    
    // Error handler for micro-apps
    addErrorHandler((err) => {
      console.error('Single-SPA Error:', err);
      showErrorNotification(err);
    });
    
    // Get the routes from the layout template
    const layoutElement = document.querySelector('#single-spa-layout');
    if (!layoutElement) {
      throw new Error('Layout element #single-spa-layout not found!');
    }
    
    const routes = constructRoutes(layoutElement);
    console.log('[Single-SPA] Routes constructed:', routes);

    // Construct applications with Module Federation
    const applications = constructApplications({
      routes,
      loadApp({ name }) {
        console.log(`[Module Federation] Loading app: ${name}`);
        
        const moduleMap = {
          '@micro-frontends/dashboard': () => import('dashboard/App'),
          '@micro-frontends/products': () => import('products/App'),
          '@micro-frontends/settings': () => import('settings/App'),
        };
        
        const loader = moduleMap[name];
        if (!loader) {
          throw new Error(`Unknown app: ${name}`);
        }
        
        return loader()
          .then(module => {
            console.log(`[Module Federation] Loaded ${name}:`, module);
            
            if (!module.bootstrap || !module.mount || !module.unmount) {
              throw new Error(`${name} is missing required Single-SPA lifecycle methods`);
            }
            
            return {
              bootstrap: module.bootstrap,
              mount: module.mount,
              unmount: module.unmount,
            };
          })
          .catch(err => {
            console.error(`[Module Federation] Failed to load ${name}:`, err);
            throw err;
          });
      },
    });

    // Create layout engine
    const layoutEngine = constructLayoutEngine({ routes, applications });

    // Register all applications
    applications.forEach(registerApplication);
    console.log('[Single-SPA] Applications registered');

    // Start Single-SPA
    layoutEngine.activate();
    start({
      urlRerouteOnly: true,
    });
    console.log('[Single-SPA] Started');

    // Hide loading screen
    setTimeout(() => {
      const loadingScreen = document.getElementById('loading-screen');
      if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        console.log('[Single-SPA] Loading screen hidden');
      }
    }, 1000);

    // Create navigation
    createNavigation(authService, toggleTheme, store, showLoginModal);
    
    console.log('[App] Initialization complete!');
    
  } catch (error) {
    console.error('[App] Initialization failed:', error);
    showFatalError(error);
  }
}

// Theme initialization
function initializeTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.body.classList.add(`${savedTheme}-theme`);
}

// Error notification
function showErrorNotification(err) {
  const errorDiv = document.createElement('div');
  errorDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #ff4444;
    color: white;
    padding: 15px 20px;
    border-radius: 4px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    z-index: 10000;
    max-width: 400px;
  `;
  errorDiv.innerHTML = `
    <strong>Error loading micro-frontend:</strong><br>
    ${err.message || 'Unknown error'}
  `;
  document.body.appendChild(errorDiv);
  
  setTimeout(() => {
    errorDiv.remove();
  }, 5000);
}

// Fatal error display
function showFatalError(error) {
  document.body.innerHTML = `
    <div style="
      display: flex; 
      justify-content: center; 
      align-items: center; 
      height: 100vh; 
      background: #f5f5f5;
      font-family: system-ui;
    ">
      <div style="
        text-align: center; 
        background: white; 
        padding: 2rem; 
        border-radius: 8px; 
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      ">
        <h1 style="color: #e74c3c; margin-bottom: 1rem;">
          ⚠️ Application Failed to Load
        </h1>
        <p style="color: #666; margin-bottom: 1rem;">
          There was an error loading the micro-frontend application.
        </p>
        <details style="text-align: left; margin-top: 1rem;">
          <summary style="cursor: pointer; color: #3498db;">View Error Details</summary>
          <pre style="
            background: #f8f9fa; 
            padding: 1rem; 
            border-radius: 4px; 
            margin-top: 0.5rem;
            overflow: auto;
            font-size: 0.875rem;
          ">${error.stack || error.message}</pre>
        </details>
        <button onclick="window.location.reload()" style="
          background: #3498db; 
          color: white; 
          border: none; 
          padding: 0.5rem 1rem; 
          border-radius: 4px; 
          cursor: pointer;
          margin-top: 1rem;
        ">
          Reload Page
        </button>
      </div>
    </div>
  `;
}

// Navigation bar
function createNavigation(authService, toggleTheme, store, showLoginModal) {
  const nav = document.querySelector('.topnav');
  if (!nav) return;

  nav.style.cssText = `
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 0 20px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  `;

  function renderNav() {
    const isAuthenticated = authService.isAuthenticated();
    const user = authService.getCurrentUser();

    nav.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; max-width: 1200px; margin: 0 auto;">
        <div style="display: flex; align-items: center; gap: 30px;">
          <h1 style="color: white; font-size: 20px; margin: 15px 0;">Micro-Frontend POC</h1>
          ${isAuthenticated ? `
            <a href="/" style="color: white; text-decoration: none; padding: 20px 10px; display: inline-block; transition: opacity 0.2s;" 
               onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'">Dashboard</a>
            <a href="/products" style="color: white; text-decoration: none; padding: 20px 10px; display: inline-block; transition: opacity 0.2s;"
               onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'">Products</a>
            <a href="/settings" style="color: white; text-decoration: none; padding: 20px 10px; display: inline-block; transition: opacity 0.2s;"
               onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'">Settings</a>
          ` : ''}
        </div>
        <div style="display: flex; align-items: center; gap: 15px;">
          <button id="theme-toggle" style="background: rgba(255,255,255,0.2); border: none; color: white; padding: 8px 16px; border-radius: 4px; cursor: pointer; transition: background 0.2s;"
                  onmouseover="this.style.background='rgba(255,255,255,0.3)'" onmouseout="this.style.background='rgba(255,255,255,0.2)'">
            🌓 Toggle Theme
          </button>
          ${isAuthenticated ? `
            <span style="color: white;">Welcome, ${user.username}!</span>
            <button id="logout-btn" style="background: rgba(255,255,255,0.2); border: none; color: white; padding: 8px 16px; border-radius: 4px; cursor: pointer;">
              Logout
            </button>
          ` : `
            <button id="login-btn" style="background: rgba(255,255,255,0.2); border: none; color: white; padding: 8px 16px; border-radius: 4px; cursor: pointer;">
              Login
            </button>
          `}
        </div>
      </div>
    `;

    // Event listeners
    const themeToggle = nav.querySelector('#theme-toggle');
    const loginBtn = nav.querySelector('#login-btn');
    const logoutBtn = nav.querySelector('#logout-btn');
    // Intercept internal navigation links to avoid full page reloads
    nav.querySelectorAll('a[href^="/"], a[href^="./"]').forEach(a => {
      a.addEventListener('click', ev => {
        if (ev.metaKey || ev.ctrlKey || ev.button === 1) return; // allow new tab
        ev.preventDefault();
        const href = a.getAttribute('href');
        if (!href) return;
        window.history.pushState(null, '', href);
        window.dispatchEvent(new PopStateEvent('popstate'));
      });
    });

    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        store.dispatch(toggleTheme());
      });
    }

    if (loginBtn) {
      loginBtn.addEventListener('click', showLoginModal);
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        await authService.logout();
        renderNav();
        window.history.pushState(null, '', '/');
        window.dispatchEvent(new PopStateEvent('popstate'));
      });
    }
  }

  // Subscribe to auth changes
  authService.onAuthChange(renderNav);
  renderNav();

  // Listen for cross-microfrontend login request events (e.g., NavBar Login button)
  document.addEventListener('mf:show-login', () => {
    showLoginModal();
  });
}

// Login modal
function showLoginModal() {
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10000;
  `;

  modal.innerHTML = `
    <div style="background: white; padding: 30px; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.3); max-width: 400px; width: 90%;">
      <h2 style="margin-bottom: 20px; color: #333;">Login</h2>
      <form id="login-form">
        <div style="margin-bottom: 15px;">
          <label style="display: block; margin-bottom: 5px; color: #666;">Username</label>
          <input type="text" id="username" required 
                 style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;">
        </div>
        <div style="margin-bottom: 20px;">
          <label style="display: block; margin-bottom: 5px; color: #666;">Password</label>
          <input type="password" id="password" required 
                 style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;">
        </div>
        <div style="display: flex; gap: 10px;">
          <button type="submit" 
                  style="flex: 1; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 12px; border-radius: 4px; cursor: pointer; font-size: 14px;">
            Login
          </button>
          <button type="button" id="cancel-btn"
                  style="flex: 1; background: #ddd; color: #333; border: none; padding: 12px; border-radius: 4px; cursor: pointer; font-size: 14px;">
            Cancel
          </button>
        </div>
      </form>
      <p style="margin-top: 15px; font-size: 12px; color: #999;">
        💡 Hint: Use any username/password combination
      </p>
    </div>
  `;

  document.body.appendChild(modal);

  const form = modal.querySelector('#login-form');
  const cancelBtn = modal.querySelector('#cancel-btn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = modal.querySelector('#username').value;
    const password = modal.querySelector('#password').value;

    try {
      await window.authService.login(username, password);
      modal.remove();
      window.history.pushState(null, '', '/dashboard');
      window.dispatchEvent(new PopStateEvent('popstate'));
    } catch (error) {
      alert('Login failed. Please try again.');
    }
  });

  cancelBtn.addEventListener('click', () => {
    modal.remove();
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });
}

// Start the application
initializeApp();