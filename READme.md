# 🚀 Pro Productivity Dashboard

A feature-rich, responsive Single Page Application (SPA) built with vanilla JavaScript, HTML, and CSS. This dashboard serves as a comprehensive daily hub to manage tasks, track goals, maintain focus, and monitor local weather.

## 🌟 Features

* **Dynamic Dashboard:** Real-time clock and date widget with a dynamic background that automatically changes based on the time of day (Morning, Afternoon, Night).
* **Live Weather Integration:** Uses the Geolocation API to find the user's location and fetches real-time weather data (temp, humidity, wind) via the Open-Meteo API.
* **Task Management (Todo List):** Full CRUD functionality for daily tasks, including priority tagging, searching, and local storage persistence.
* **Daily Flow Planner:** A structured time-blocking grid to plan out the day hour-by-hour.
* **Pomodoro Focus Timer:** A bug-free 25-minute countdown timer with start, pause, and reset functionality to maintain deep work states.
* **API-Driven Motivation:** Fetches and displays random inspirational quotes from an external API (DummyJSON).
* **Daily Goals Tracker:** Visual progress bars for daily habits (e.g., drinking water, reading) with increment/decrement logic.
* **Light/Dark Theme Switcher:** A smooth UI toggle that saves the user's theme preference to local storage.
* **Fully Responsive:** Glassmorphism UI optimized for ultrawide monitors, tablets, and mobile devices using advanced CSS media queries.

## 🛠️ Technologies Used

* **HTML5:** Semantic structure and layout.
* **CSS3:** Flexbox, CSS Grid, custom variables, glassmorphism UI design, and mobile-first media queries.
* **JavaScript (ES6+):** ES Modules, DOM manipulation, state management, and event handling.
* **Web APIs:** `fetch()`, `localStorage`, `navigator.geolocation`, `setInterval()`.

## 🧠 What I Learned

Building this project was a massive leap in my frontend development journey. Key takeaways include:

1.  **State Management & Data Persistence:** Learned how to keep the UI in sync with JavaScript arrays/objects and how to use `localStorage` so user data (tasks, goals, theme) survives page refreshes.
2.  **Asynchronous JavaScript:** Mastered using `async`/`await` and `try/catch` blocks to talk to external servers (Weather and Quotes APIs) without freezing the UI.
3.  **Modular Code Architecture:** Moved away from a single massive JS file by using ES6 `import/export` to separate logic (e.g., `todo.js`, `timer.js`, `dashboard.js`), making the codebase scalable and readable.
4.  **Event Delegation & Bug Prevention:** Handled complex UI interactions, including locking state variables (like `isRunning` in the timer) to prevent browser memory leaks and multi-click bugs.

## 🌿 Git & Version Control Workflow

This project was built using an industry-standard Git branching model. Instead of pushing everything to `master` at once, each feature was built in isolation and merged upon completion.

### Standard Feature Workflow used:
```bash
# 1. Create and switch to a new isolated branch
git checkout -b feature/new-feature-name

# 2. Build the feature, then save it
git add .
git commit -m "feat: added new feature logic"

# 3. Switch back to the main app and merge the isolated code
git checkout master
git merge feature/new-feature-name