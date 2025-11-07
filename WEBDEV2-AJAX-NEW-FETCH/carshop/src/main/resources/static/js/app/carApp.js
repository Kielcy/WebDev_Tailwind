/**
 * Main Car Application Controller
 * Orchestrates all components and handles application flow
 */

const CarApp = {
    tableBody: null,
    loginScreen: null,
    appScreen: null,

    /**
     * Initialize the application
     */
    init() {
        // Get DOM elements
        this.tableBody = document.getElementById('car-table-body');
        this.loginScreen = document.getElementById('loginScreen');
        this.appScreen = document.getElementById('carApp');

        // Initialize components
        if (typeof CarForm !== 'undefined') {
            CarForm.init();
        }

        if (typeof LoginForm !== 'undefined') {
            LoginForm.init();
        }

        // Set up form submission handler
        const form = document.getElementById('carForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                this.handleFormSubmit(e);
            });
        }

        // Check authentication and load data
        this.checkAuth();
        if (this.checkAuth()) {
            this.loadCars();
        }
    },

    /**
     * Check authentication status and update UI
     * @returns {boolean} True if authenticated
     */
    checkAuth() {
        const isAuthenticated = AuthService.isAuthenticated();

        if (!isAuthenticated) {
            if (this.loginScreen) {
                this.loginScreen.classList.remove('hidden');
            }
            if (this.appScreen) {
                this.appScreen.classList.add('hidden');
            }
            return false;
        }

        if (this.loginScreen) {
            this.loginScreen.classList.add('hidden');
        }
        if (this.appScreen) {
            this.appScreen.classList.remove('hidden');
        }
        return true;
    },

    /**
     * Load and display all cars
     */
    async loadCars() {
        try {
            const cars = await CarAPI.getAllCars();
            if (this.tableBody && typeof CarTable !== 'undefined') {
                CarTable.render(cars, this.tableBody);
            }
        } catch (error) {
            console.error('Error loading cars:', error);
            this.showError('Failed to load cars. Please try again.');
        }
    },

    /**
     * Handle car form submission
     * @param {Event} e - Submit event
     */
    async handleFormSubmit(e) {
        e.preventDefault();

        if (typeof CarForm === 'undefined') {
            console.error('CarForm not available');
            return;
        }

        const validation = CarForm.validate();
        if (!validation.isValid) {
            console.error('Form validation failed:', validation.errors);
            return;
        }

        const formData = CarForm.getFormData();
        const carIdInput = document.getElementById('carId');
        const carId = carIdInput?.value;

        try {
            if (carId) {
                await CarAPI.updateCar(parseInt(carId), formData);
            } else {
                await CarAPI.createCar(formData);
            }

            CarForm.close();
            this.loadCars();
        } catch (error) {
            console.error('Error saving car:', error);
            this.showError('Failed to save car. Please try again.');
        }
    },

    /**
     * Open form to edit a car
     * @param {number} id - Car ID
     */
    async editCar(id) {
        try {
            const car = await CarAPI.getCarById(id);
            if (typeof CarForm !== 'undefined') {
                CarForm.open(car);
            }
        } catch (error) {
            console.error('Error loading car for edit:', error);
            this.showError('Failed to load car details. Please try again.');
        }
    },

    /**
     * Delete a car
     * @param {number} id - Car ID
     */
    async deleteCar(id) {
        if (!confirm('Are you sure you want to delete this car?')) {
            return;
        }

        try {
            await CarAPI.deleteCar(id);
            this.loadCars();
        } catch (error) {
            console.error('Error deleting car:', error);
            this.showError('Failed to delete car. Please try again.');
        }
    },

    /**
     * Open form to add a new car
     */
    openForm() {
        if (typeof CarForm !== 'undefined') {
            CarForm.open();
        }
    },

    /**
     * Close the car form
     */
    closeForm() {
        if (typeof CarForm !== 'undefined') {
            CarForm.close();
        }
    },

    /**
     * Logout user
     */
    logout() {
        AuthService.logout();
        this.checkAuth();
    },

    /**
     * Show error message to user
     * @param {string} message - Error message
     */
    showError(message) {
        // Simple alert for now - can be replaced with a toast notification
        alert(message);
    }
};

// Make functions globally available for onclick handlers
window.CarApp = CarApp;
window.editCar = (id) => CarApp.editCar(id);
window.deleteCar = (id) => CarApp.deleteCar(id);
window.openForm = () => CarApp.openForm();
window.closeForm = () => CarApp.closeForm();
window.logout = () => CarApp.logout();

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => CarApp.init());
} else {
    CarApp.init();
}

