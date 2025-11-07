/**
 * Authentication Service
 * Handles authentication and authorization
 */

const AuthService = {
    /**
     * Check if user is authenticated
     * @returns {boolean} True if authenticated
     */
    isAuthenticated() {
        return !!localStorage.getItem('token');
    },

    /**
     * Get authentication token
     * @returns {string|null} Token or null
     */
    getToken() {
        return localStorage.getItem('token');
    },

    /**
     * Set authentication token
     * @param {string} token - Authentication token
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
     * @param {string} username - Username
     * @param {string} password - Password
     * @returns {Promise<boolean>} True if login successful
     */
    async login(username, password) {
        // TODO: Replace with actual API call
        if (username === 'admin' && password === 'admin123') {
            this.setToken('fake-token');
            return true;
        }
        return false;
    },

    /**
     * Validate login form
     * @param {string} username - Username
     * @param {string} password - Password
     * @returns {Object} Validation result with isValid and errors
     */
    validateLogin(username, password) {
        const errors = {};
        
        if (!username || username.trim() === '') {
            errors.username = 'Username is required';
        }
        
        if (!password || password.trim() === '') {
            errors.password = 'Password is required';
        }
        
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AuthService;
}

