// Mock Authentication Service
class AuthService {
  constructor() {
    this.user = null;
    this.listeners = [];
    this.loadUserFromStorage();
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
        this.notifyListeners();
        resolve(this.user);
      }, 500); // Simulate network delay
    });
  }

  logout() {
    this.user = null;
    localStorage.removeItem('currentUser');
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
