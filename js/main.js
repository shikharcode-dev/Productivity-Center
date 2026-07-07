import { initNavigation } from './navigation.js';
import { initTodo } from './todo.js';
import { initPlanner } from './planner.js'; // 1. Import it

document.addEventListener('DOMContentLoaded', () => {
    console.log("Main app is booting up...");
    
    initNavigation(); 
    initTodo(); 
    initPlanner(); // 2. Boot it up!
});