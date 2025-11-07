import React, { useState, useEffect } from 'react';
import { CarAPI } from '../services/carApi';
import './CarForm.css';

function CarForm({ car, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    licensePlateNumber: '',
    make: '',
    model: '',
    year: new Date().getFullYear(),
    color: '',
    bodyType: '',
    engineType: '',
    transmission: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (car) {
      setFormData({
        licensePlateNumber: car.licensePlateNumber || '',
        make: car.make || '',
        model: car.model || '',
        year: car.year || new Date().getFullYear(),
        color: car.color || '',
        bodyType: car.bodyType || '',
        engineType: car.engineType || '',
        transmission: car.transmission || '',
      });
    }
  }, [car]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'year' ? parseInt(value) || 0 : value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.licensePlateNumber.trim()) {
      newErrors.licensePlateNumber = 'License plate is required';
    }

    if (!formData.make.trim()) {
      newErrors.make = 'Make is required';
    }

    if (!formData.model.trim()) {
      newErrors.model = 'Model is required';
    }

    if (!formData.year || formData.year < 1886) {
      newErrors.year = 'Valid year is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      if (car) {
        await CarAPI.updateCar(car.carId, formData);
      } else {
        await CarAPI.createCar(formData);
      }
      onSuccess();
    } catch (err) {
      alert('Failed to save car. Please try again.');
      console.error('Error saving car:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{car ? 'Edit Car' : 'Add New Car'}</h2>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="car-form">
          <div className="form-group">
            <label htmlFor="licensePlateNumber">License Plate *</label>
            <input
              type="text"
              id="licensePlateNumber"
              name="licensePlateNumber"
              value={formData.licensePlateNumber}
              onChange={handleChange}
              className={errors.licensePlateNumber ? 'error' : ''}
              required
            />
            {errors.licensePlateNumber && (
              <span className="error-message">{errors.licensePlateNumber}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="make">Make *</label>
            <input
              type="text"
              id="make"
              name="make"
              value={formData.make}
              onChange={handleChange}
              className={errors.make ? 'error' : ''}
              required
            />
            {errors.make && (
              <span className="error-message">{errors.make}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="model">Model *</label>
            <input
              type="text"
              id="model"
              name="model"
              value={formData.model}
              onChange={handleChange}
              className={errors.model ? 'error' : ''}
              required
            />
            {errors.model && (
              <span className="error-message">{errors.model}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="year">Year *</label>
            <input
              type="number"
              id="year"
              name="year"
              value={formData.year}
              onChange={handleChange}
              className={errors.year ? 'error' : ''}
              min="1886"
              required
            />
            {errors.year && (
              <span className="error-message">{errors.year}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="color">Color</label>
            <input
              type="text"
              id="color"
              name="color"
              value={formData.color}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="bodyType">Body Type</label>
            <input
              type="text"
              id="bodyType"
              name="bodyType"
              value={formData.bodyType}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="engineType">Engine Type</label>
            <input
              type="text"
              id="engineType"
              name="engineType"
              value={formData.engineType}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="transmission">Transmission</label>
            <input
              type="text"
              id="transmission"
              name="transmission"
              value={formData.transmission}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CarForm;

