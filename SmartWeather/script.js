const apiKey = "0133cc5316757ac730cc46ae342334e4";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");
const historyDiv = document.getElementById("history");
const consoleOutput = document.getElementById("consoleOutput");


// Console logger for Event Loop analysis
function log(message) {

    console.log(message);

    const p = document.createElement("div");
    p.innerText = message;

    consoleOutput.appendChild(p);

}


// Save to LocalStorage
function saveHistory(city) {

    let history = JSON.parse(localStorage.getItem("history")) || [];

    if (!history.includes(city)) {
        history.push(city);
    }

    localStorage.setItem("history", JSON.stringify(history));

    showHistory();

}


// Show history
function showHistory() {

    historyDiv.innerHTML = "";

    let history = JSON.parse(localStorage.getItem("history")) || [];

    history.forEach(city => {

        const span = document.createElement("span");

        span.innerText = city;

        span.onclick = () => fetchWeather(city);

        historyDiv.appendChild(span);

    });

}


// Display weather
function displayWeather(data) {

    weatherInfo.innerHTML = `
        <div class="weather-row">
            <span>City</span>
            <span>${data.name}</span>
        </div>

        <div class="weather-row">
            <span>Temp</span>
            <span>${data.main.temp} °C</span>
        </div>

        <div class="weather-row">
            <span>Weather</span>
            <span>${data.weather[0].main}</span>
        </div>

        <div class="weather-row">
            <span>Humidity</span>
            <span>${data.main.humidity}%</span>
        </div>

        <div class="weather-row">
            <span>Wind</span>
            <span>${data.wind.speed} m/s</span>
        </div>
    `;

}


// Error display
function showError(msg) {

    weatherInfo.innerHTML = `<div class="error">${msg}</div>`;

}


// Fetch weather using async/await
async function fetchWeather(city) {

    log("Sync Start");

    log("[Async] Start fetching");

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );

        log("Promise resolved (Microtask)");

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        log("[Async] Data received");

        displayWeather(data);

        saveHistory(city);

    }

    catch (error) {

        log("[Error] " + error.message);

        showError(error.message);

    }

    log("Sync End");

}


// Promise version (.then / .catch demonstration)
function fetchWeatherPromise(city) {

    fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    )
    .then(response => {

        log(".then() called");

        if (!response.ok) {
            throw new Error("City not found");
        }

        return response.json();

    })
    .then(data => {

        displayWeather(data);

    })
    .catch(error => {

        log(".catch() called");

        showError(error.message);

    });

}


// Button click
searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {

        showError("Enter city name");

        return;

    }

    fetchWeather(city);

});


// Load history on start
showHistory();


// Event loop demo logs
log("Script Start");

setTimeout(() => {

    log("setTimeout (Macrotask)");

}, 0);

Promise.resolve().then(() => {

    log("Promise.then (Microtask)");

});

log("Script End");