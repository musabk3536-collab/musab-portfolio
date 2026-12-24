
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const windSpeed = document.getElementById("windSpeed");
const humidity = document.getElementById("humidity");
// Search button
searchBtn.addEventListener("click", getWeather);

// Enter key
cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

// Main weather function
async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        condition.textContent = "Please enter a city name!";
        return;
    }

    condition.textContent = "Loading weather...";
    temperature.textContent = "--°C";

    try {

        // Find city coordinates
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        if (!geoResponse.ok) {
            throw new Error("Unable to find city!");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        const place = geoData.results[0];

        // Get current weather
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m&timezone=auto`
        );

        if (!weatherResponse.ok) {
            throw new Error("Weather data unavailable!");
        }

        const weatherData = await weatherResponse.json();
        const current = weatherData.current;

        // Display weather
        cityName.textContent = place.name;

        temperature.textContent =
            Math.round(current.temperature_2m) + "°C";

        condition.textContent =
            getCondition(current.weather_code);
            windSpeed.textContent = current.wind_speed_10m + " km/h";

humidity.textContent = current.relative_humidity_2m + "%";

    } catch (error) {

        cityName.textContent = "Weather App";
        temperature.textContent = "--°C";
        condition.textContent = error.message;

    }
}

// Weather condition function
function getCondition(code) {

    if (code === 0) return "☀️ Clear Sky";

    if ([1, 2, 3].includes(code))
        return "🌤️ Partly Cloudy";

    if ([45, 48].includes(code))
        return "🌫️ Foggy";

    if ([51, 53, 55].includes(code))
        return "🌦️ Drizzle";

    if ([61, 63, 65, 80, 81, 82].includes(code))
        return "🌧️ Rainy";

    if ([71, 73, 75, 77, 85, 86].includes(code))
        return "❄️ Snowy";

    if ([95, 96, 99].includes(code))
        return "⛈️ Thunderstorm";

    return "Weather information available";
}
