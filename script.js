const API_KEY = "YOUR_API_KEY";


// =========================
// HTML ELEMENTS
// =========================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const city = document.getElementById("city");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");

const humidity = document.getElementById("humidity");
const precipitation = document.getElementById("precipitation");
const windSpeed = document.getElementById("windSpeed");

const weatherIcon = document.querySelector(".weather-icon i");

const errorMessage = document.getElementById("errorMessage");

const loadingMessage = document.getElementById("loadingMessage");

// =========================
// WEATHER ICON
// =========================

function updateWeatherIcon(weatherType) {

    if (weatherType === "Clear") {
        weatherIcon.className = "fa-solid fa-sun";
    }

    else if (weatherType === "Clouds") {
        weatherIcon.className = "fa-solid fa-cloud";
    }

    else if (weatherType === "Rain") {
        weatherIcon.className = "fa-solid fa-cloud-rain";
    }

    else if (weatherType === "Drizzle") {
        weatherIcon.className = "fa-solid fa-cloud-rain";
    }

    else if (weatherType === "Thunderstorm") {
        weatherIcon.className = "fa-solid fa-cloud-bolt";
    }

    else if (weatherType === "Snow") {
        weatherIcon.className = "fa-solid fa-snowflake";
    }

    else if (
        weatherType === "Mist" ||
        weatherType === "Fog" ||
        weatherType === "Haze"
    ) {
        weatherIcon.className = "fa-solid fa-smog";
    }

    else {
        weatherIcon.className = "fa-solid fa-cloud-sun";
    }
}


// =========================
// GET WEATHER
// =========================

async function getWeather(cityName) {

    try {

        errorMessage.style.display = "none";

        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;

            loadingMessage.style.display = "block";

        const response = await fetch(url);

                loadingMessage.style.display = "none";

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();


        // City
        city.textContent = data.name;


        // Temperature
        temperature.textContent = `${Math.round(data.main.temp)}°C`;


        // Condition
        condition.textContent = data.weather[0].description;


        // Weather Icon
        updateWeatherIcon(data.weather[0].main);


        // Humidity
        humidity.textContent = `${data.main.humidity}%`;


        // Precipitation
        if (data.rain && data.rain["1h"] !== undefined) {
            precipitation.textContent = `${data.rain["1h"]} mm`;
        } else {
            precipitation.textContent = "0 mm";
        }


        // Wind
        const windKmh = data.wind.speed * 3.6;

        windSpeed.textContent = `${Math.round(windKmh)} km/h`;

    }

    catch (error) {

        console.error(error);

        errorMessage.textContent =
            "City not found. Please try again.";

        errorMessage.style.display = "block";

        

    }
}


// =========================
// SEARCH BUTTON
// =========================

searchBtn.addEventListener("click", function () {

    const searchedCity = cityInput.value.trim();

    if (searchedCity === "") {
        alert("Please enter a city name");
        return;
    }

    getWeather(searchedCity);
});

cityInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});