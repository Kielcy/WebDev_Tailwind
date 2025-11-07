/**
 * Car API Service
 * Handles all API calls related to cars
 */

const CarAPI = {
    /**
     * Fetch all cars
     * @returns {Promise<Array>} Array of car objects
     */
    async getAllCars() {
        try {
            const response = await fetch('/api/cars');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching cars:', error);
            throw error;
        }
    },

    /**
     * Fetch a single car by ID
     * @param {number} id - Car ID
     * @returns {Promise<Object>} Car object
     */
    async getCarById(id) {
        try {
            const response = await fetch(`/api/cars/${id}`);
            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error('Car not found');
                }
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching car:', error);
            throw error;
        }
    },

    /**
     * Create a new car
     * @param {Object} carData - Car data object
     * @returns {Promise<Object>} Created car object
     */
    async createCar(carData) {
        try {
            const response = await fetch('/api/cars', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(carData),
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Error creating car:', error);
            throw error;
        }
    },

    /**
     * Update an existing car
     * @param {number} id - Car ID
     * @param {Object} carData - Updated car data
     * @returns {Promise<Object>} Updated car object
     */
    async updateCar(id, carData) {
        try {
            const response = await fetch(`/api/cars/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(carData),
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Error updating car:', error);
            throw error;
        }
    },

    /**
     * Delete a car by ID
     * @param {number} id - Car ID
     * @returns {Promise<void>}
     */
    async deleteCar(id) {
        try {
            const response = await fetch(`/api/cars/${id}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
        } catch (error) {
            console.error('Error deleting car:', error);
            throw error;
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CarAPI;
}

