import React, { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { getMockWeatherData } from './utils/mockWeatherData';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('');
  const [isDemoMode, setIsDemoMode] = useState(false);

  // Default city on load
  useEffect(() => {
    fetchWeather('New York');
  }, []);

  const fetchWeather = async (cityName) => {
    if (!cityName.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Using OpenWeatherMap API (free tier)
      // Get your free API key from https://openweathermap.org/api
      const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
      
      // Check if API key is configured
      const useMockData = !API_KEY || API_KEY === 'YOUR_API_KEY_HERE' || API_KEY.trim() === '' || API_KEY === 'your_openweathermap_api_key_here';
      
      if (useMockData) {
        // Use mock data for portfolio demonstration
        setIsDemoMode(true);
        // Simulate API delay for realistic experience
        await new Promise(resolve => setTimeout(resolve, 800));
        const mockData = getMockWeatherData(cityName);
        setWeatherData(mockData);
        setCity('');
        setLoading(false);
        return;
      } else {
        setIsDemoMode(false);
      }

      // Use real API if key is configured
      const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;

      const response = await fetch(API_URL);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        
        if (response.status === 404) {
          throw new Error('City not found. Please check the spelling and try again.');
        } else if (response.status === 401) {
          throw new Error('Invalid API key. Please check your API key in the .env file. Get a free key at https://openweathermap.org/api');
        } else if (response.status === 429) {
          throw new Error('API rate limit exceeded. Please try again later.');
        } else {
          throw new Error(errorData.message || 'Failed to fetch weather data. Please try again later.');
        }
      }

      const data = await response.json();
      setWeatherData(data);
      setCity('');
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (cityName) => {
    fetchWeather(cityName);
  };

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <h1>🌤️ Weather App</h1>
          <p className="subtitle">Get real-time weather information</p>
          {isDemoMode && (
            <div className="demo-badge">
              🎯 Demo Mode - Using sample data
            </div>
          )}
        </header>

        <SearchBar onSearch={handleSearch} city={city} setCity={setCity} />

        {loading && <LoadingSpinner />}

        {error && <ErrorMessage message={error} />}

        {weatherData && !loading && !error && (
          <WeatherCard data={weatherData} />
        )}

        <footer className="app-footer">
          <p>Built with React • Professional Portfolio Project</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
