import React from 'react';

function Settings({ unit, setUnit }) {
  return (
    <div className="settings-container">
      <p className="settings-header">Preferences</p>

      <div className="setting-card">
        <h3>Temperature Unit</h3>
        <div className="unit-toggle">
          <button
            className={unit === 'metric' ? 'active-unit' : ''}
            onClick={() => setUnit('metric')}
          >
            °C — Celsius
          </button>
          <button
            className={unit === 'imperial' ? 'active-unit' : ''}
            onClick={() => setUnit('imperial')}
          >
            °F — Fahrenheit
          </button>
        </div>
      </div>

      <div className="setting-card">
        <h3>About</h3>
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
          Weather App — powered by OpenWeatherMap API.<br />
          Real-time data for any city worldwide.
        </p>
      </div>

      <p className="settings-version">Version 1.0.0</p>
    </div>
  );
}

export default Settings;