import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ data }) => {
  const {
    name,
    main: { temp, feels_like, humidity, temp_min, temp_max },
    weather,
    wind: { speed },
    sys: { country },
  } = data;

  const weatherIcon = weather[0].icon;
  const weatherDescription = weather[0].description;
  const iconUrl = `https://openweathermap.org/img/wn/${weatherIcon}@2x.png`;

  const formatDate = () => {
    const date = new Date();
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  return (
    <div className="weather-card">
      <div className="weather-header">
        <div className="location">
          <h2>{name}, {country}</h2>
          <p className="date">{formatDate()}</p>
        </div>
      </div>

      <div className="weather-main">
        <div className="temperature-section">
          <div className="weather-icon-container">
            <img 
              src={iconUrl} 
              alt={weatherDescription}
              className="weather-icon"
            />
          </div>
          <div className="temperature">
            <span className="temp-value">{Math.round(temp)}</span>
            <span className="temp-unit">°C</span>
          </div>
        </div>
        <p className="weather-description">
          {weatherDescription.charAt(0).toUpperCase() + weatherDescription.slice(1)}
        </p>
        <p className="feels-like">
          Feels like {Math.round(feels_like)}°C
        </p>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Min Temp</span>
          <span className="detail-value">{Math.round(temp_min)}°C</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Max Temp</span>
          <span className="detail-value">{Math.round(temp_max)}°C</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{speed} m/s</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
