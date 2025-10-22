const apiKey = "9fafce07f70930b4410c7cbc69d9e80a";

document.addEventListener("DOMContentLoaded", () => {
  const searchBtn = document.getElementById("search-btn");
  const cityInput = document.getElementById("city-input");

  searchBtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();
    if (!city) {
      alert("Please enter a city name!");
      return;
    }
    console.log("Searching for:", city); // ← Проверим
    fetchWeather(city);
  });
});

async function fetchWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=en`
    );

    if (!response.ok) {
      throw new Error("City not found!");
    }

    const weatherData = await response.json();
    console.log("Weather data:", weatherData); // ← Проверим
    displayWeather(weatherData);
  } catch (error) {
    alert(error.message);
  }
}

function displayWeather(data) {
  const now = new Date();

  document.getElementById("city-name").textContent = `City: ${data.name}`;
  document.getElementById(
    "temperature"
  ).textContent = `Temperature: ${data.main.temp.toFixed(1)}°C`;
  document.getElementById(
    "description"
  ).textContent = `Description: ${data.weather[0].description}`;
  document.getElementById(
    "weather-icon"
  ).src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  document.getElementById(
    "feels-like"
  ).textContent = `Feels like: ${data.main.feels_like.toFixed(1)}°C`;
  document.getElementById(
    "humidity"
  ).textContent = `Humidity: ${data.main.humidity}%`;
  document.getElementById(
    "wind"
  ).textContent = `Wind: ${data.wind.speed} m/s`;

  document.getElementById(
    "datetime"
  ).textContent = `Updated: ${now.toLocaleDateString("en-GB")} ${now.toLocaleTimeString(
    "en-GB"
  )}`;

  document.querySelector(".weather-info").style.display = "block";
}
