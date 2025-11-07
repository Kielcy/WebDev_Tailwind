import React, { useState, useEffect } from 'react';
import { CarAPI } from '../services/carApi';
import './CarList.css';

function CarList({ onAddCar, onEditCar, onLogout }) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCars();
  }, []);

  const loadCars = async () => {
    try {
      setLoading(true);
      const data = await CarAPI.getAllCars();
      setCars(data);
      setError('');
    } catch (err) {
      setError('Failed to load cars. Please try again.');
      console.error('Error loading cars:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this car?')) {
      return;
    }

    try {
      await CarAPI.deleteCar(id);
      loadCars();
    } catch (err) {
      alert('Failed to delete car. Please try again.');
      console.error('Error deleting car:', err);
    }
  };

  if (loading) {
    return (
      <div className="car-list-container">
        <div className="loading">Loading cars...</div>
      </div>
    );
  }

  return (
    <div className="car-list-container">
      <div className="car-list-header">
        <h1 className="car-list-title">Car Shop</h1>
        <div className="car-list-actions">
          <button onClick={onLogout} className="btn btn-secondary">
            Logout
          </button>
          <button onClick={onAddCar} className="btn btn-primary">
            + Add Car
          </button>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Plate</th>
              <th>Make</th>
              <th>Model</th>
              <th>Year</th>
              <th>Color</th>
              <th>Body</th>
              <th>Engine</th>
              <th>Transmission</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.length === 0 ? (
              <tr>
                <td colSpan="10" className="text-center">
                  No cars found. Add a car to get started!
                </td>
              </tr>
            ) : (
              cars.map((car) => (
                <tr key={car.carId}>
                  <td>{car.carId}</td>
                  <td>{car.licensePlateNumber}</td>
                  <td>{car.make}</td>
                  <td>{car.model}</td>
                  <td>{car.year}</td>
                  <td>{car.color || ''}</td>
                  <td>{car.bodyType || ''}</td>
                  <td>{car.engineType || ''}</td>
                  <td>{car.transmission || ''}</td>
                  <td>
                    <button
                      onClick={() => onEditCar(car)}
                      className="btn btn-sm btn-primary"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(car.carId)}
                      className="btn btn-sm btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CarList;

