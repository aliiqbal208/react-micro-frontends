import { registerApplication, start, addErrorHandler } from 'single-spa';
import { constructApplications, constructRoutes, constructLayoutEngine } from 'single-spa-layout';
import { authService } from './auth.js';

// Import Redux store and actions - will be loaded via SystemJS
let store, toggleThemeAction, setThemeAction, loginSuccessAction, logoutAction;

// Load Redux dependencies
System.import('@micro-frontends/shared-utils').then((sharedUtils) => {
  store = sharedUtils.store;
  toggleThemeAction = sharedUtils.toggleTheme;
  setThemeAction = sharedUtils.setTheme;
  loginSuccessAction = sharedUtils.loginSuccess;
  logoutAction = sharedUtils.logout;
  
  // Make store globally available
  window.__REDUX_STORE__ = store;
  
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
});

// Error handler for micro-apps
addErrorHandler((err) => {
  console.error('Single-SPA Error:', err);
  
  // Show error notification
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
});

// Get the routes from the layout template
const routes = constructRoutes(document.querySelector('#single-spa-layout'));

// Construct applications with activity functions
const applications = constructApplications({
  routes,
  loadApp({ name }) {
    return System.import(name);
  },
});

// Create layout engine
const layoutEngine = constructLayoutEngine({ routes, applications });

// Register all applications
applications.forEach(registerApplication);

// Hide loading screen after apps start
layoutEngine.activate();
start({
  urlRerouteOnly: true,
});

setTimeout(() => {
  const loadingScreen = document.getElementById('loading-screen');
  if (loadingScreen) {
    loadingScreen.classList.add('hidden');
  }
}, 1000);

// Create navigation bar
function createNavigation() {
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
            <span style="color: white;">👤 ${user.username}</span>
            <button id="logout-btn" style="background: rgba(255,255,255,0.2); border: none; color: white; padding: 8px 16px; border-radius: 4px; cursor: pointer; transition: background 0.2s;"
                    onmouseover="this.style.background='rgba(255,255,255,0.3)'" onmouseout="this.style.background='rgba(255,255,255,0.2)'">
              Logout
            </button>
          ` : `
            <button id="login-btn" style="background: rgba(255,255,255,0.2); border: none; color: white; padding: 8px 16px; border-radius: 4px; cursor: pointer; transition: background 0.2s;"
                    onmouseover="this.style.background='rgba(255,255,255,0.3)'" onmouseout="this.style.background='rgba(255,255,255,0.2)'">
              Login
            </button>
          `}
        </div>
      </div>
    `;

    // Add event listeners
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        authService.logout();
        window.location.href = '/';
      });
    }

    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
      loginBtn.addEventListener('click', showLoginModal);
    }

    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', toggleTheme);
    }
  }

  // Listen to auth changes
  authService.onAuthChange(renderNav);
  
  // Initial render
  renderNav();
}

// Theme toggle functionality
function toggleTheme() {
  if (!store || !toggleThemeAction) {
    console.warn('Redux store not loaded yet');
    return;
  }
  
  // Dispatch Redux action instead of custom event
  store.dispatch(toggleThemeAction());
}

// Load saved theme
function loadTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.body.classList.remove('light-theme', 'dark-theme');
  document.body.classList.add(`${savedTheme}-theme`);
  
  // When Redux store loads, sync the theme
  System.import('@micro-frontends/shared-utils').then((sharedUtils) => {
    if (savedTheme !== sharedUtils.store.getState().theme.mode) {
      sharedUtils.store.dispatch(sharedUtils.setTheme(savedTheme));
    }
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
      await authService.login(username, password);
      modal.remove();
      window.location.href = '/dashboard';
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

// Initialize
loadTheme();
createNavigation();

// Export auth service for micro-apps
window.authService = authService;
