import { initNavigation } from './navigation.js';

// Wait for the HTML DOM to fully load before running our JS
document.addEventListener('DOMContentLoaded', () => {
    console.log("Main app is booting up...");
    
    initNavigation(); // Calling the function we imported
});