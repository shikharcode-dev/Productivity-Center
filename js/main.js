import { initNavigation } from './navigation.js';
import { initTodo } from './todo.js'; // 1. Import the Todo logic

// Wait for the HTML DOM to fully load before running our JS
document.addEventListener('DOMContentLoaded', () => {
    console.log("Main app is booting up...");
    
    initNavigation(); 
    initTodo(); // 2. Boot up the Todo list!
});