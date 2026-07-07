export function initPomodoro() {
    // 1. STATE VARIABLES
    let timeLeft = 25 * 60; // 25 minutes converted to seconds (1500)
    let timerId = null;     // Holds the ID of the interval so we can stop it later
    let isRunning = false;  // Prevents the "multiple click" speed bug

    // Select DOM Elements
    const display = document.getElementById('countdown');
    const startBtn = document.getElementById('start');
    const pauseBtn = document.getElementById('pause');
    const resetBtn = document.getElementById('reset');

    // 2. HELPER: Formats seconds into MM:SS (e.g., 1500 -> 25:00)
    function updateDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        
        // Use padStart to ensure single digits get a leading zero (e.g., 09 instead of 9)
        const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        display.textContent = formattedTime;
    }

    // 3. START FUNCTION
    function startTimer() {
        // If it's already running, do nothing (prevents runaway timers!)
        if (isRunning) return; 
        
        isRunning = true;
        
        // setInterval runs the code inside it exactly once every 1000ms (1 second)
        timerId = setInterval(() => {
            timeLeft--;
            updateDisplay();

            if (timeLeft === 0) {
                clearInterval(timerId); // Stop the clock
                isRunning = false;
                alert("Session Complete! Take a 5-minute break, bro.");
            }
        }, 1000);
    }

    // 4. PAUSE FUNCTION
    function pauseTimer() {
        clearInterval(timerId); // Kills the current interval
        isRunning = false;
    }

    // 5. RESET FUNCTION
    function resetTimer() {
        clearInterval(timerId);
        isRunning = false;
        timeLeft = 25 * 60; // Reset back to 1500 seconds
        updateDisplay();
    }

    // 6. ATTACH LISTENERS
    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);

    // Boot up the first render so it doesn't stay blank
    updateDisplay();
}