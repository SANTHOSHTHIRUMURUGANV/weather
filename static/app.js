document.addEventListener("DOMContentLoaded", () => {
    const searchBtn = document.getElementById("search-btn");
    const cityInput = document.getElementById("city-input");
    const weatherCard = document.getElementById("weather-card");
    const errorMessage = document.getElementById("error-message");

    // UI Elements
    const locationName = document.getElementById("location-name");
    const temperature = document.getElementById("temperature");
    const apparentTemp = document.getElementById("apparent-temp");
    const humidity = document.getElementById("humidity");
    const windSpeed = document.getElementById("wind-speed");
    const precipitation = document.getElementById("precipitation");

    async function fetchWeather(city) {
        try {
            // Hide previous results and errors
            weatherCard.classList.add("hidden");
            errorMessage.classList.add("hidden");
            
            // Show loading state on button
            const originalBtnText = searchBtn.innerText;
            searchBtn.innerText = "Loading...";
            searchBtn.disabled = true;

            const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || "Failed to fetch weather data");
            }

            // Update UI
            locationName.innerText = `${data.city}, ${data.country}`;
            temperature.innerText = data.current.temperature_2m;
            apparentTemp.innerText = data.current.apparent_temperature;
            humidity.innerText = `${data.current.relative_humidity_2m}`;
            windSpeed.innerText = `${data.current.wind_speed_10m} km/h`;
            precipitation.innerText = `${data.current.precipitation} mm`;

            // Display card
            weatherCard.classList.remove("hidden");

        } catch (error) {
            errorMessage.innerText = error.message;
            errorMessage.classList.remove("hidden");
        } finally {
            searchBtn.innerText = "Search";
            searchBtn.disabled = false;
        }
    }

    searchBtn.addEventListener("click", () => {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeather(city);
        }
    });

    cityInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            const city = cityInput.value.trim();
            if (city) {
                fetchWeather(city);
            }
        }
    });
});
