// Mock Authentication Service
class AuthService {
  constructor() {
    this.user = null;
    this.listeners = [];
    this.store = null;
    this.loginSuccessAction = null;
    this.logoutAction = null;
    this.loadUserFromStorage();
    this.initRedux();
  }

  async initRedux() {
    try {
      const [storeModule, userSliceModule] = await Promise.all([
        import('shared/store'),
        import('shared/slices/userSlice.js'),
      ]);
      
      this.store = storeModule.default;
      this.loginSuccessAction = userSliceModule.loginSuccess;
      this.logoutAction = userSliceModule.logout;
      
      // If user is already loaded, sync to Redux
      if (this.user) {
        this.store.dispatch(this.loginSuccessAction(this.user));
      }
    } catch (error) {
      console.warn('Failed to load Redux store in auth service:', error);
    }
  }

  loadUserFromStorage() {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.user = JSON.parse(storedUser);
    }
  }

  login(username, password) {
    // Mock login - accept any username/password
    return new Promise((resolve) => {
      setTimeout(() => {
        this.user = {
          id: Math.random().toString(36).substr(2, 9),
          username: username,
          email: `${username}@example.com`,
          role: 'user',
          loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('currentUser', JSON.stringify(this.user));
        
        // Dispatch to Redux if available
        if (this.store && this.loginSuccessAction) {
          this.store.dispatch(this.loginSuccessAction(this.user));
        }
        
        this.notifyListeners();
        resolve(this.user);
      }, 500); // Simulate network delay
    });
  }

  logout() {
    this.user = null;
    localStorage.removeItem('currentUser');
    
    // Dispatch to Redux if available
    if (this.store && this.logoutAction) {
      this.store.dispatch(this.logoutAction());
    }
    
    this.notifyListeners();
  }

  isAuthenticated() {
    return this.user !== null;
  }

  getCurrentUser() {
    return this.user;
  }

  onAuthChange(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  notifyListeners() {
    this.listeners.forEach(listener => listener(this.user));
  }
}

export const authService = new AuthService();
