/**
 * Login Form UI Component
 * Handles login form interactions and validation
 */

const LoginForm = {
    form: null,
    usernameInput: null,
    passwordInput: null,
    usernameError: null,
    passwordError: null,
    loginError: null,

    /**
     * Initialize the login form component
     */
    init() {
        this.form = document.getElementById('loginForm');
        this.usernameInput = document.getElementById('username');
        this.passwordInput = document.getElementById('password');
        this.usernameError = document.getElementById('usernameError');
        this.passwordError = document.getElementById('passwordError');
        this.loginError = document.getElementById('loginError');

        if (!this.form) {
            console.error('Login form not found');
            return;
        }

        this.form.addEventListener('submit', (e) => {
            this.handleSubmit(e);
        });
    },

    /**
     * Handle form submission
     * @param {Event} e - Submit event
     */
    async handleSubmit(e) {
        e.preventDefault();
        this.clearErrors();

        const username = this.usernameInput?.value || '';
        const password = this.passwordInput?.value || '';

        const validation = AuthService.validateLogin(username, password);

        if (!validation.isValid) {
            this.showValidationErrors(validation.errors);
            return;
        }

        try {
            const success = await AuthService.login(username, password);
            if (success) {
                // Trigger auth check and reload cars
                if (typeof CarApp !== 'undefined') {
                    CarApp.checkAuth();
                    if (CarApp.checkAuth()) {
                        CarApp.loadCars();
                    }
                } else {
                    // Fallback if CarApp is not available
                    window.location.reload();
                }
            } else {
                this.showError('loginError', 'Incorrect username or password');
            }
        } catch (error) {
            console.error('Login error:', error);
            this.showError('loginError', 'An error occurred during login');
        }
    },

    /**
     * Show validation errors
     * @param {Object} errors - Error object with field names as keys
     */
    showValidationErrors(errors) {
        if (errors.username && this.usernameError) {
            this.showError('usernameError', errors.username);
        }
        if (errors.password && this.passwordError) {
            this.showError('passwordError', errors.password);
        }
    },

    /**
     * Show an error message
     * @param {string} errorId - ID of the error element
     * @param {string} message - Error message
     */
    showError(errorId, message) {
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.remove('hidden');
        }
    },

    /**
     * Clear all error messages
     */
    clearErrors() {
        const errorElements = [
            this.usernameError,
            this.passwordError,
            this.loginError
        ];

        errorElements.forEach(element => {
            if (element) {
                element.classList.add('hidden');
            }
        });
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LoginForm;
}

