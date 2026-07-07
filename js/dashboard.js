export function initDashboard() {
    // DOM Elements
    const clockDisplay = document.getElementById('clock');
    const dateDisplay = document.getElementById('date');
    const cityDisplay = document.getElementById('city');
    const tempDisplay = document.getElementById('temp');
    const descDisplay = document.getElementById('weather-desc');
    const humidityDisplay = document.getElementById('humidity');
    const windDisplay = document.getElementById('wind');
    const appBody = document.getElementById('body'); // To change the background[cite: 9]

    // --- 1. CLOCK & DYNAMIC BACKGROUND ---
    function updateClockAndBg() {
        const now = new Date();
        
        // Format Time 
        clockDisplay.textContent = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true 
        }); //[cite: 9]

        // Format Date 
        dateDisplay.textContent = now.toLocaleDateString('en-US', { 
            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' 
        }); //[cite: 9]

        // Dynamic Image Logic based on the hour (0-23)
        const hour = now.getHours(); //[cite: 9]

        // Pointing straight to your local assets folder with the correct .png extension!
        const morningImg = "assets/morning.png"; 
        const afternoonImg = "assets/afternoon.png";
        const nightImg = "assets/night.png";

        // We use a much darker linear-gradient overlay here (0.6 to 0.9 opacity).
        // This acts like dark sunglasses over your images to perfectly fit the dark theme!
        if (hour >= 5 && hour < 12) {
            // Morning Image
            appBody.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url('${morningImg}')`;
        } else if (hour >= 12 && hour < 18) {
            // Afternoon Image
            appBody.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url('${afternoonImg}')`;
        } else {
            // Night Image (Extra dark for night time)
            appBody.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url('${nightImg}')`;
        } //[cite: 9]

        // Make sure the image covers the whole screen perfectly
        appBody.style.backgroundSize = "cover";
        appBody.style.backgroundPosition = "center";
        appBody.style.backgroundAttachment = "fixed"; //[cite: 9]
    }

    // --- 2. WEATHER API (Using Open-Meteo - No API Key required!) ---
    async function fetchWeather(lat, lon, cityName) {
        try {
            tempDisplay.textContent = 'Loading...';
            
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`; //[cite: 9]
            const response = await fetch(url);
            const data = await response.json();
            const current = data.current; //[cite: 9]

            // Simple Weather Code Mapper
            const weatherCodes = {
                0: "Clear Sky", 1: "Mainly Clear", 2: "Partly Cloudy", 3: "Overcast",
                45: "Fog", 51: "Drizzle", 61: "Rain", 71: "Snow", 95: "Thunderstorm"
            }; //[cite: 9]
            
            // If the exact code isn't in our tiny dictionary, default to "Mixed Weather"
            const condition = weatherCodes[current.weather_code] || "Mixed Weather"; //[cite: 9]

            // Update DOM
            cityDisplay.textContent = cityName;
            tempDisplay.textContent = `${Math.round(current.temperature_2m)}°C`;
            descDisplay.textContent = condition;
            humidityDisplay.textContent = `Humidity: ${current.relative_humidity_2m}%`;
            windDisplay.textContent = `Wind: ${current.wind_speed_10m} km/h`; //[cite: 9]

        } catch (error) {
            console.error("Weather Fetch Error: ", error);
            tempDisplay.textContent = '--°C';
            descDisplay.textContent = 'Weather Unavailable'; //[cite: 9]
        }
    }

    // --- 3. GEOLOCATION FUNCTON ---
    function initWeather() {
        // If the browser supports location finding
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    // Success! Found the user.
                    fetchWeather(position.coords.latitude, position.coords.longitude, "Your Location");
                },
                (error) => {
                    // User denied location or it failed. Fallback to Varanasi
                    console.log("Location denied. Defaulting to Varanasi."); //[cite: 9]
                    fetchWeather(25.3176, 82.9739, "Varanasi, IN"); //[cite: 9]
                }
            ); //[cite: 9]
        } else {
            // Fallback for old browsers
            fetchWeather(25.3176, 82.9739, "Varanasi, IN"); //[cite: 9]
        }
    }
    
    // Start the clock instantly, then update it every 1 second (1000ms)
    updateClockAndBg();
    setInterval(updateClockAndBg, 1000);
    initWeather();
}