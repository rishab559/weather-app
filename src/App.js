import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const apiKey = "c0a3293bbc4b74df7a4aa6be2de6ae46"; // <-- Replace with your OpenWeatherMap API key

  const getWeather = async () => {
    setError('');
    setWeather(null);
    if (!city) {
      setError('Please enter a city name.');
      return;
    }
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      setWeather(response.data);
    } catch (err) {
      setError('City not found or API error.');
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Weather App</h1>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button onClick={getWeather}>Get Weather</button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {weather && (
          <div>
            <h2>{weather.name}, {weather.sys.country}</h2>
            <p>Temperature: {weather.main.temp}°C</p>
            <p>Condition: {weather.weather[0].main}</p>
            <p>Description: {weather.weather[0].description}</p>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;