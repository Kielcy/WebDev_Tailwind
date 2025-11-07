import axios from 'axios';

const API_BASE_URL = '/api/cars';

export const CarAPI = {
  /**
   * Fetch all cars
   */
  async getAllCars() {
    const response = await axios.get(API_BASE_URL);
    return response.data;
  },

  /**
   * Fetch a single car by ID
   */
  async getCarById(id) {
    const response = await axios.get(`${API_BASE_URL}/${id}`);
    return response.data;
  },

  /**
   * Create a new car
   */
  async createCar(carData) {
    const response = await axios.post(API_BASE_URL, carData);
    return response.data;
  },

  /**
   * Update an existing car
   */
  async updateCar(id, carData) {
    const response = await axios.put(`${API_BASE_URL}/${id}`, carData);
    return response.data;
  },

  /**
   * Delete a car by ID
   */
  async deleteCar(id) {
    await axios.delete(`${API_BASE_URL}/${id}`);
  },
};

