import React from 'react';

// Lightweight client-side navigation that works with single-spa router

// Lightweight client-side navigation that works with single-spa router
function navigate(ev) {
  // Allow ctrl/cmd clicks and middle button to open in new tab
  if (ev.metaKey || ev.ctrlKey || ev.button === 1) return;
  const anchor = ev.currentTarget;
  const href = anchor.getAttribute('href');
  if (!href) return;
  ev.preventDefault();
  // Push new history state then dispatch popstate so single-spa can pick it up
  window.history.pushState(null, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

const linkStyle = {
  padding: '0.65rem 0.9rem',
  cursor: 'pointer',
  textDecoration: 'none',
  color: 'inherit',
  display: 'flex',
  alignItems: 'center',
  gap: '0.35rem',
  fontSize: '0.9rem',
  borderRadius: '6px',
  lineHeight: 1.2,
  fontWeight: 500
};

const activeStyle = {
  background: 'rgba(0,0,0,0.07)'
};

function isActive(path) {
  return window.location.pathname === path;
}

export const NavBar = () => {
  // NavBar consumes global Redux user slice (made available via window.__REDUX_STORE__)
  // and AuthService (window.authService) to decide which navigation items to show.
  // Public: Home, Products. Private (authenticated only): Dashboard, Settings + user chip + Logout.
  // Guests only see a Login button which dispatches a custom event handled by the shell (mf:show-login).
  const [auth, setAuth] = React.useState({ isAuthenticated: false, user: null });
  const storeRef = React.useRef(null);

  // Subscribe to global Redux store if available
  React.useEffect(() => {
    const store = window.__REDUX_STORE__;
    if (!store) return;
    storeRef.current = store;
    const update = () => {
      const state = store.getState();
      setAuth({
        isAuthenticated: state.user?.isAuthenticated || false,
        user: state.user?.currentUser || null
      });
    };
    update();
    const unsubscribe = store.subscribe(update);
    return unsubscribe;
  }, []);

  function triggerLogin() {
    // Let shell show its login modal
    document.dispatchEvent(new Event('mf:show-login'));
  }

  function triggerLogout() {
    if (window.authService) {
      window.authService.logout();
    }
  }

  return (
    <header style={{
      width: '100%',
      background: 'var(--nav-bg, #ffffff)',
      borderBottom: '1px solid #e0e0e0',
      boxShadow: '0 2px 4px rgba(0,0,0,0.06)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      fontFamily: 'system-ui'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.45rem 1rem'
      }}>
        <div style={{fontWeight: 600, fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '0.4rem'}}>
          <span style={{opacity: 0.85}}>🌐</span> MF Platform
        </div>
        <nav style={{display: 'flex', gap: '0.25rem', alignItems: 'center'}}>
          {/* Public links */}
          <a href="/" onClick={navigate} style={{...linkStyle, ...(isActive('/') ? activeStyle : {})}}>🏠 Home</a>
          <a href="/products" onClick={navigate} style={{...linkStyle, ...(isActive('/products') ? activeStyle : {})}}>🛍️ Products</a>

          {/* Private links only visible when authenticated */}
          {auth.isAuthenticated && (
            <>
              <a href="/dashboard" onClick={navigate} style={{...linkStyle, ...(isActive('/dashboard') ? activeStyle : {})}}>� Dashboard</a>
              <a href="/settings" onClick={navigate} style={{...linkStyle, ...(isActive('/settings') ? activeStyle : {})}}>⚙️ Settings</a>
            </>
          )}

          <div style={{marginLeft: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
            {auth.isAuthenticated ? (
              <>
                <span style={{
                  fontSize: '0.7rem',
                  background: 'rgba(0,0,0,0.05)',
                  padding: '0.35rem 0.55rem',
                  borderRadius: '999px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}>👤 {auth.user?.username}</span>
                <button onClick={triggerLogout} style={{
                  border: 'none',
                  background: '#ff675c',
                  color: 'white',
                  padding: '0.5rem 0.75rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.7rem',
                  fontWeight: 600
                }}>Logout</button>
              </>
            ) : (
              <button onClick={triggerLogin} style={{
                border: 'none',
                background: 'linear-gradient(135deg,#667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '0.55rem 0.85rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.75rem',
                fontWeight: 600
              }}>Login</button>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
