import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';

// Import Components
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastList from './components/ForecastList';
import ForecastChart from './components/ForecastChart';
import Settings from './components/Settings';

// Navbar with router-aware active state
function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? "nav-item active" : "nav-item";

  return (
    <nav className="bottom-nav">
      <Link to="/" className={isActive("/")}>
        <span className="nav-item-icon">🌤️</span>
        <small>Now</small>
      </Link>
      <Link to="/hourly" className={isActive("/hourly")}>
        <span className="nav-item-icon">📈</span>
        <small>Hourly</small>
      </Link>
      <Link to="/daily" className={isActive("/daily")}>
        <span className="nav-item-icon">📅</span>
        <small>Daily</small>
      </Link>
      <Link to="/settings" className={isActive("/settings")}>
        <span className="nav-item-icon">⚙️</span>
        <small>Settings</small>
      </Link>
    </nav>
  );
}

// Empty state for when no city searched yet
function EmptyState({ onLocation }) {
  return (
    <div className="empty-state">
      <span className="empty-state-icon">🌍</span>
      <p>Search for a city above<br />or use your current location</p>
    </div>
  );
}

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("metric");

  const API_KEY = "288fd46392cc441a7253ff4e91d73b4c";

  const fetchAllData = async (lat, lon, cityName) => {
    try {
      if (!cityName && !lat) return;

      const query = cityName ? `q=${cityName}` : `lat=${lat}&lon=${lon}`;
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?${query}&appid=${API_KEY}&units=${unit}&lang=th`;
      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?${query}&appid=${API_KEY}&units=${unit}&lang=th`;

      const [weatherRes, forecastRes] = await Promise.all([
        fetch(weatherUrl),
        fetch(forecastUrl)
      ]);

      const weatherData = await weatherRes.json();
      const forecastData = await forecastRes.json();

      if (weatherRes.ok && forecastRes.ok) {
        setWeather(weatherData);
        setForecast(forecastData);
        setError("");
      } else {
        setError("City not found. Please try again.");
      }
    } catch (err) {
      setError("Connection error. Please check your network.");
    }
  };

  useEffect(() => {
    if (weather) {
      fetchAllData(null, null, weather.name);
    }
  }, [unit]);

  const handleSearch = () => { if (city.trim()) fetchAllData(null, null, city); };

  const handleLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        fetchAllData(position.coords.latitude, position.coords.longitude);
        setCity("");
      }, () => {
        setError("Location access denied.");
      });
    }
  };

  return (
    <BrowserRouter>
      <div className="app-container">

        {/* Search section */}
        <div className="top-section">
          <SearchBar
            city={city} setCity={setCity}
            fetchWeather={handleSearch}
            fetchWeatherByLocation={handleLocation}
          />
          {error && <p className="error-msg">{error}</p>}
        </div>

        {/* Main content */}
        <div className="content-area">
          <Routes>

            {/* Home: Now */}
            <Route path="/" element={
              weather
                ? <WeatherCard weather={weather} unit={unit} />
                : (
                  <div className="welcome-text-container">
                    <h1 className="welcome-title">
                      Weather that<br />helps you<br />
                      <span className="welcome-title-gradient">plan ahead</span>
                      <span className="cursor-gradient"></span>
                    </h1>
                    <p className="welcome-subtitle">
                      Real-time weather data for any city in the world.
                    </p>
                    <div className="welcome-actions">
                      <button
                        className="action-btn dark"
                        onClick={() => document.querySelector('.search-input')?.focus()}
                      >
                        Search City
                      </button>
                      <button className="action-btn light" onClick={handleLocation}>
                        📍 My Location
                      </button>
                    </div>
                  </div>
                )
            } />

            {/* Hourly chart */}
            <Route path="/hourly" element={
              forecast
                ? <ForecastChart forecast={forecast} />
                : <EmptyState />
            } />

            {/* Daily list */}
            <Route path="/daily" element={
              forecast
                ? <ForecastList forecast={forecast} />
                : <EmptyState />
            } />

            {/* Settings */}
            <Route path="/settings" element={
              <Settings unit={unit} setUnit={setUnit} />
            } />

          </Routes>
        </div>

        {/* Bottom navigation */}
        <Navbar />
      </div>
    </BrowserRouter>
  );
}

export default App;