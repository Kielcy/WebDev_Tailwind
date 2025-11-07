/**
 * Authentication Service
 */

export const AuthService = {
  /**
   * Check if user is authenticated
   */
  isAuthenticated() {
    return !!localStorage.getItem('token');
  },

  /**
   * Get authentication token
   */
  getToken() {
    return localStorage.getItem('token');
  },

  /**
   * Set authentication token
   */
  setToken(token) {
    localStorage.setItem('token', token);
  },

  /**
   * Remove authentication token (logout)
   */
  logout() {
    localStorage.removeItem('token');
  },

  /**
   * Login with username and password
   */
  async login(username, password) {
    // TODO: Replace with actual API call
    if (username === 'admin' && password === 'admin123') {
      this.setToken('fake-token');
      return true;
    }
    return false;
  },
};

