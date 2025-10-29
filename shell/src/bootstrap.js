// Bootstrap file to handle async Module Federation loading
console.log('[Bootstrap] Waiting for DOMContentLoaded before initializing Module Federation...');

function loadRootConfig() {
  import('./root-config')
    .then(() => {
      console.log('[Bootstrap] Application loaded successfully');
    })
    .catch(err => {
      console.error('[Bootstrap] Failed to load root-config:', err);
      
      // Show a user-friendly error page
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
              🚫 Module Federation Error
            </h1>
            <p style="color: #666; margin-bottom: 1rem;">
              Failed to load the application modules. This might be due to:
            </p>
            <ul style="text-align: left; color: #666; margin-bottom: 1rem;">
              <li>Remote services are not running</li>
              <li>Network connectivity issues</li>
              <li>Module Federation configuration errors</li>
            </ul>
            <details style="text-align: left; margin-top: 1rem;">
              <summary style="cursor: pointer; color: #3498db;">View Error Details</summary>
            <pre style="
              background: #f8f9fa; 
              padding: 1rem; 
              border-radius: 4px; 
              margin-top: 0.5rem;
              overflow: auto;
              font-size: 0.875rem;
            ">${err.stack || err.message}</pre>
          </details>
          <button onclick="window.location.reload()" style="
            background: #3498db; 
            color: white; 
            border: none; 
            padding: 0.5rem 1rem; 
            border-radius: 4px; 
            cursor: pointer;
          ">
            Retry
          </button>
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
    });
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', loadRootConfig);
} else {
  loadRootConfig();
}
