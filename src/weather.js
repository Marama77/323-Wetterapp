// API-Key einfügen
const API_KEY = '316dd4a38a13cbe2f19956771d5eaeaa';

// pure Funktion: fetch + JSON
export const fetchWeather = (city) =>
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=de`)
    .then(res => res.json())
    .then(data => {
      if (data.cod !== 200) throw new Error(data.message);
      return data;
    });