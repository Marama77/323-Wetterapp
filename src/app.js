import { fetchWeather } from './weather.js';
import { render } from './view.js';

// immutable App-State
const createState = () => Object.freeze({ city: '', weatherData: null, error: null });

export const initApp = (root) => {
  let state = createState();

  // Funktion, um State zu aktualisieren und DOM neu zu rendern
  const setState = (newState) => {
    state = Object.freeze({ ...state, ...newState });
    render(root, state, onCitySubmit);
  };

  // Event Handler
  const onCitySubmit = (city) => {
    if (!city) return;
    setState({ city, weatherData: null, error: null });

    fetchWeather(city)
      .then(data => setState({ weatherData: data, error: null }))
      .catch(err => setState({ weatherData: null, error: err.message }));
  };

  // Initial Render
  render(root, state, onCitySubmit);
};