/**
 * Car Table UI Component
 * Handles rendering and interaction with the car table
 */

const CarTable = {
    /**
     * Render cars in the table
     * @param {Array} cars - Array of car objects
     * @param {HTMLElement} tableBody - Table body element
     */
    render(cars, tableBody) {
        if (!tableBody) {
            console.error('Table body element not found');
            return;
        }

        if (!cars || cars.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="10" style="text-align: center; padding: 16px; color: var(--color-text-muted);">
                        No cars found. Add a car to get started!
                    </td>
                </tr>
            `;
            return;
        }

        tableBody.innerHTML = cars.map(car => this.renderCarRow(car)).join('');
    },

    /**
     * Render a single car row
     * @param {Object} car - Car object
     * @returns {string} HTML string for the row
     */
    renderCarRow(car) {
        return `
            <tr style="background-color: var(--color-surface); color: var(--color-text-primary); transition: background-color 0.2s;" 
                onmouseover="this.style.backgroundColor='var(--color-surface-hover)'" 
                onmouseout="this.style.backgroundColor='var(--color-surface)'">
                <td style="padding: 12px; border-bottom: 1px solid var(--color-border);">${car.carId}</td>
                <td style="padding: 12px; border-bottom: 1px solid var(--color-border);">${this.escapeHtml(car.licensePlateNumber)}</td>
                <td style="padding: 12px; border-bottom: 1px solid var(--color-border);">${this.escapeHtml(car.make)}</td>
                <td style="padding: 12px; border-bottom: 1px solid var(--color-border);">${this.escapeHtml(car.model)}</td>
                <td style="padding: 12px; border-bottom: 1px solid var(--color-border);">${car.year}</td>
                <td style="padding: 12px; border-bottom: 1px solid var(--color-border);">${this.escapeHtml(car.color || '')}</td>
                <td style="padding: 12px; border-bottom: 1px solid var(--color-border);">${this.escapeHtml(car.bodyType || '')}</td>
                <td style="padding: 12px; border-bottom: 1px solid var(--color-border);">${this.escapeHtml(car.engineType || '')}</td>
                <td style="padding: 12px; border-bottom: 1px solid var(--color-border);">${this.escapeHtml(car.transmission || '')}</td>
                <td style="padding: 12px; border-bottom: 1px solid var(--color-border);">
                    <button onclick="CarApp.editCar(${car.carId})" class="btn btn-primary btn-sm">
                        Edit
                    </button>
                    <button onclick="CarApp.deleteCar(${car.carId})" class="btn btn-danger btn-sm" style="margin-left: 8px;">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    },

    /**
     * Escape HTML to prevent XSS attacks
     * @param {string} text - Text to escape
     * @returns {string} Escaped text
     */
    escapeHtml(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CarTable;
}

