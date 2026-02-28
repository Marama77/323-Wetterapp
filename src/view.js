// Pure Funktion: erzeugt HTML als String
const renderWeatherHTML = (weatherData) => {
    if (!weatherData) return '';
    const { name, main, weather } = weatherData;
    const weatherInfo = Object.freeze({
      city: name,
      temp: main.temp,
      description: weather[0].description,
      icon: `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`
    });
  
    return `
      <h2 class="text-xl font-semibold">${weatherInfo.city}</h2>
      <img class="mx-auto" src="${weatherInfo.icon}" alt="${weatherInfo.description}">
      <p class="text-lg">${weatherInfo.temp.toFixed(1)}°C</p>
      <p class="capitalize">${weatherInfo.description}</p>
    `;
  };
  
  export const render = (root, state, onCitySubmit) => {
    root.innerHTML = `
      <div class="bg-white p-6 rounded-lg shadow-lg w-96">
        <h1 class="text-2xl font-bold mb-4 text-center">Wetter-App</h1>
        <input id="city-input" type="text" placeholder="Stadt eingeben"
               class="border p-2 w-full rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
               value="${state.city}">
        <button id="get-weather" class="bg-blue-500 text-white p-2 w-full rounded hover:bg-blue-600">
          Wetter abrufen
        </button>
        <div id="weather-result" class="mt-4 text-center">
          ${state.error ? `<p class="text-red-500">${state.error}</p>` : renderWeatherHTML(state.weatherData)}
        </div>
      </div>
    `;
  
    document.getElementById('get-weather').addEventListener('click', () => {
      const city = document.getElementById('city-input').value.trim();
      onCitySubmit(city);
    });
  };