import React from 'react';

function ForecastList({ forecast }) {
  const next24Hours = forecast.list.slice(0, 8);

  return (
    <div className="forecast-list-container" style={{ marginTop: '16px' }}>
      <h3>Forecast (3-hour intervals) 🕒</h3>

      <div className="forecast-list">
        {next24Hours.map((item, index) => (
          <div key={index} className="forecast-item">

            {/* Time */}
            <span className="forecast-time">
              {new Date(item.dt * 1000).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
              })}
            </span>

            {/* Description (middle) */}
            <span style={{ flex: 1, fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              {item.weather[0].description}
            </span>

            {/* Icon */}
            <div className="forecast-icon-container">
              <img
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                alt={item.weather[0].description}
              />
            </div>

            {/* Temperature */}
            <span className="forecast-temp">
              {Math.round(item.main.temp)}°
            </span>

          </div>
        ))}
      </div>
    </div>
  );
}

export default ForecastList;