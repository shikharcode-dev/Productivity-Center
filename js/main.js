import { initNavigation } from './navigation.js';
import { initTodo } from './todo.js';
import { initPlanner } from './planner.js';
import { initPomodoro } from './pomodoro.js'; // 1. Import it

document.addEventListener('DOMContentLoaded', () => {
    console.log("Main app is booting up...");
    
    initNavigation(); 
    initTodo(); 
    initPlanner(); 
    initPomodoro(); // 2. Boot it up!
});