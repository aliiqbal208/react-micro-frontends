/**
 * Shared State Manager
 * Manages global state across micro-frontends
 */
class StateManager {
  constructor() {
    this.state = {};
    this.listeners = {};
  }

  /**
   * Get a value from state
   * @param {string} key - State key
   * @returns {*} State value
   */
  get(key) {
    return this.state[key];
  }

  /**
   * Set a value in state
   * @param {string} key - State key
   * @param {*} value - State value
   */
  set(key, value) {
    const oldValue = this.state[key];
    this.state[key] = value;
    
    // Notify listeners
    if (this.listeners[key]) {
      this.listeners[key].forEach(callback => {
        try {
          callback(value, oldValue);
        } catch (error) {
          console.error(`Error in state listener for ${key}:`, error);
        }
      });
    }
  }

  /**
   * Subscribe to state changes
   * @param {string} key - State key
   * @param {function} callback - Callback function
   * @returns {function} Unsubscribe function
   */
  subscribe(key, callback) {
    if (!this.listeners[key]) {
      this.listeners[key] = [];
    }
    this.listeners[key].push(callback);
    
    // Call immediately with current value
    callback(this.state[key]);
    
    // Return unsubscribe function
    return () => {
      this.listeners[key] = this.listeners[key].filter(cb => cb !== callback);
    };
  }

  /**
   * Update state with partial object
   * @param {object} updates - Object with state updates
   */
  update(updates) {
    Object.keys(updates).forEach(key => {
      this.set(key, updates[key]);
    });
  }

  /**
   * Remove a key from state
   * @param {string} key - State key
   */
  remove(key) {
    delete this.state[key];
    delete this.listeners[key];
  }

  /**
   * Clear all state
   */
  clear() {
    this.state = {};
    this.listeners = {};
  }

  /**
   * Get all state
   * @returns {object} Current state
   */
  getAll() {
    return { ...this.state };
  }
}

// Create singleton instance
const stateManager = new StateManager();

export default stateManager;
