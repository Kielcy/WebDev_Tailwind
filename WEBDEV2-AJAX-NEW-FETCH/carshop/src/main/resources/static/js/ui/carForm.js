/**
 * Car Form UI Component
 * Handles the car form modal and form interactions
 */

const CarForm = {
    modal: null,
    form: null,
    formTitle: null,
    carIdInput: null,

    /**
     * Initialize the form component
     */
    init() {
        this.modal = document.getElementById('carFormModal');
        this.form = document.getElementById('carForm');
        this.formTitle = document.getElementById('formTitle');
        this.carIdInput = document.getElementById('carId');

        if (!this.modal || !this.form) {
            console.error('Car form elements not found');
            return;
        }

        // Close modal when clicking outside
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.close();
            }
        });

        // Close modal on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !this.modal.classList.contains('hidden')) {
                this.close();
            }
        });
    },

    /**
     * Open the form modal
     * @param {Object|null} car - Car object to edit, or null for new car
     */
    open(car = null) {
        if (!this.modal) {
            console.error('Modal element not found');
            return;
        }

        this.modal.classList.remove('hidden');
        this.modal.classList.add('flex');

        if (car) {
            this.formTitle.textContent = 'Edit Car';
            this.populateForm(car);
        } else {
            this.formTitle.textContent = 'Add New Car';
            this.resetForm();
        }
    },

    /**
     * Close the form modal
     */
    close() {
        if (this.modal) {
            this.modal.classList.add('hidden');
            this.modal.classList.remove('flex');
            this.resetForm();
        }
    },

    /**
     * Populate form with car data
     * @param {Object} car - Car object
     */
    populateForm(car) {
        const fields = [
            'carId',
            'licensePlateNumber',
            'make',
            'model',
            'year',
            'color',
            'bodyType',
            'engineType',
            'transmission'
        ];

        fields.forEach(field => {
            const input = document.getElementById(field);
            if (input) {
                input.value = car[field] || '';
            }
        });
    },

    /**
     * Reset the form to empty state
     */
    resetForm() {
        if (this.form) {
            this.form.reset();
            if (this.carIdInput) {
                this.carIdInput.value = '';
            }
        }
    },

    /**
     * Get form data as object
     * @returns {Object} Form data
     */
    getFormData() {
        return {
            licensePlateNumber: document.getElementById('licensePlateNumber')?.value || '',
            make: document.getElementById('make')?.value || '',
            model: document.getElementById('model')?.value || '',
            year: parseInt(document.getElementById('year')?.value) || 0,
            color: document.getElementById('color')?.value || '',
            bodyType: document.getElementById('bodyType')?.value || '',
            engineType: document.getElementById('engineType')?.value || '',
            transmission: document.getElementById('transmission')?.value || ''
        };
    },

    /**
     * Validate form data
     * @returns {Object} Validation result with isValid and errors
     */
    validate() {
        const data = this.getFormData();
        const errors = {};

        if (!data.licensePlateNumber.trim()) {
            errors.licensePlateNumber = 'License plate is required';
        }

        if (!data.make.trim()) {
            errors.make = 'Make is required';
        }

        if (!data.model.trim()) {
            errors.model = 'Model is required';
        }

        if (!data.year || data.year < 1886) {
            errors.year = 'Valid year is required';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CarForm;
}

