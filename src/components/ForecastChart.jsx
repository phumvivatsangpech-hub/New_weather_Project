import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function ForecastChart({ forecast }) {
  const data = forecast.list.slice(0, 8).map(item => ({
    time: new Date(item.dt * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
    temp: Math.round(item.main.temp),
    humidity: item.main.humidity,
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          background: 'rgba(8, 11, 20, 0.95)',
          border: '1px solid rgba(99, 179, 237, 0.2)',
          borderRadius: '12px',
          padding: '10px 14px',
          fontSize: '0.8rem',
        }}>
          <p style={{ margin: 0, color: '#94a3b8', marginBottom: '4px' }}>{label}</p>
          <p style={{ margin: 0, color: '#63b3ed', fontWeight: 700 }}>
            {payload[0].value}°
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="forecast-chart-container" style={{ marginTop: '16px' }}>
      <h3>Temperature Trend (24h) 📈</h3>

      <div style={{ width: '100%', height: 200 }}>
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#63b3ed" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#63b3ed" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#63b3ed" />
                <stop offset="100%" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="time"
              stroke="#475569"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              hide
              domain={['dataMin - 2', 'dataMax + 2']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="temp"
              stroke="url(#lineGrad)"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#colorTemp)"
              dot={{ fill: '#63b3ed', strokeWidth: 0, r: 3 }}
              activeDot={{ fill: '#a78bfa', strokeWidth: 0, r: 5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ForecastChart;