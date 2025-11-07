/**
 * Main Entry Point
 * Loads all modules and initializes the application
 */

// Load order matters - dependencies first
(function() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        console.log('Car Shop Application Initialized');
        // CarApp.init() is called in carApp.js
    }
})();

