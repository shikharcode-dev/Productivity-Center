import { initNavigation } from './navigation.js';
import { initTodo } from './todo.js';
import { initPlanner } from './planner.js';
import { initPomodoro } from './pomodoro.js';
import { initQuotes } from './quotes.js'; 
import { initDashboard } from './dashboard.js';
import { initGoals } from './goals.js'; 
import { initTheme } from './theme.js'; // 1. Import it

document.addEventListener('DOMContentLoaded', () => {
    console.log("Main app is booting up...");
    
    initNavigation(); 
    initTodo(); 
    initPlanner(); 
    initPomodoro(); 
    initQuotes(); 
    initDashboard(); 
    initGoals(); 
    initTheme(); // 2. Boot it up!
});