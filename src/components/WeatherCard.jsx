import React from 'react';

function WeatherCard({ weather, unit }) {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`;

  // Feels-like label
  const feelsLike = Math.round(weather.main.feels_like);
  const unitSymbol = unit === 'metric' ? '°C' : '°F';
  const windUnit = unit === 'metric' ? 'm/s' : 'mph';

  return (
    <div className="weather-card">
      {/* City */}
      <p className="weather-city">
        {weather.name}, {weather.sys.country}
      </p>

      {/* Icon with glow */}
      <div className="weather-icon">
        <img
          src={iconUrl}
          alt={weather.weather[0].description}
        />
      </div>

      {/* Temperature */}
      <h1 className="temp">
        {Math.round(weather.main.temp)}{unitSymbol}
      </h1>

      {/* Description */}
      <p className="description">{weather.weather[0].description}</p>

      {/* Detail cards */}
      <div className="details">
        <div className="detail-item">
          <span>💧 Humidity</span>
          <span>{weather.main.humidity}%</span>
        </div>
        <div className="detail-item">
          <span>💨 Wind</span>
          <span>{weather.wind.speed} {windUnit}</span>
        </div>
        <div className="detail-item">
          <span>🌡️ Feels Like</span>
          <span>{feelsLike}{unitSymbol}</span>
        </div>
        <div className="detail-item">
          <span>👁️ Visibility</span>
          <span>{((weather.visibility || 0) / 1000).toFixed(1)} km</span>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;