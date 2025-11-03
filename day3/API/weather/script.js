const cityInput = document.querySelector("#cityInput");
const cityDisplay = document.querySelector(".city .value");
const tempDisplay = document.querySelector(".temp .value");
const weatherDisplay = document.querySelector(".weather .value");

async function getData() {
  const key = "fdeb67eee4db1190d66635e48a7af3bc";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityInput.value}&appid=${key}&units=metric`;
  const response = await fetch(url);

  if (!response.ok) {
    cityDisplay.textContent = "City not found";
    tempDisplay.textContent = "-";
    weatherDisplay.textContent = "-";
    return;
  }

  const data = await response.json();
  cityDisplay.textContent = data.name;
  tempDisplay.textContent = `${data.main.temp}°C`;
  weatherDisplay.textContent = data.weather[0].description;
}

document.querySelector("#searchBtn").addEventListener("click", getData);
window.addEventListener("load", getData);
