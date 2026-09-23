import React, { useEffect, useState } from "react";
import "./App.css";

const API_KEY = "74f797ebcb2c6dd6fa25dc4b882f2263";

function App() {
  const [city, setCity] = useState("Kolkata");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (searchCity = city) => {
    if (!searchCity.trim()) {
      setError("Please enter a city name.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          searchCity
        )}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();

      setWeather(data);
    } catch (err) {
      setError(
        "Unable to find weather information. Please check the city name."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather("Kolkata");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather(city);
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="weather-container">
      <div className="weather-card">
        <h1>Weather Dashboard</h1>

        <form onSubmit={handleSubmit} className="search-box">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button type="submit">Search</button>
        </form>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading weather...</p>
          </div>
        )}

        {error && !loading && (
          <div className="error">
            {error}
          </div>
        )}

        {weather && !loading && !error && (
          <div className="weather-info">
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>

            <img
              className="weather-icon"
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt={weather.weather[0].description}
            />

            <h3>{Math.round(weather.main.temp)}°C</h3>

            <p className="description">
              {weather.weather[0].description}
            </p>

            <div className="weather-details">
              <div>
                <span>🌡️</span>
                <strong>Temperature</strong>
                <p>{Math.round(weather.main.temp)}°C</p>
              </div>

              <div>
                <span>💧</span>
                <strong>Humidity</strong>
                <p>{weather.main.humidity}%</p>
              </div>

              <div>
                <span>💨</span>
                <strong>Wind Speed</strong>
                <p>{weather.wind.speed} m/s</p>
              </div>

              <div>
                <span>🌅</span>
                <strong>Sunrise</strong>
                <p>{formatTime(weather.sys.sunrise)}</p>
              </div>

              <div>
                <span>🌇</span>
                <strong>Sunset</strong>
                <p>{formatTime(weather.sys.sunset)}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;