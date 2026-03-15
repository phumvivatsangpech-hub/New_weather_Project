import React from 'react';

function SearchBar({ city, setCity, fetchWeather, fetchWeatherByLocation }) {
  return (
    <div className="search-box">
      <input
        className="search-input"
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
      />
      <button onClick={fetchWeather} title="Search">
        🔍
      </button>
      <button onClick={fetchWeatherByLocation} className="gps-btn" title="Use my location">
        📍
      </button>
    </div>
  );
}

export default SearchBar;