// Mock weather data for portfolio demonstration
// This allows the app to work without an API key

export const getMockWeatherData = (cityName) => {
  const mockData = {
    name: cityName || 'Demo City',
    sys: {
      country: 'US'
    },
    main: {
      temp: 22,
      feels_like: 20,
      temp_min: 18,
      temp_max: 25,
      humidity: 65
    },
    weather: [
      {
        main: 'Clear',
        description: 'clear sky',
        icon: '01d'
      }
    ],
    wind: {
      speed: 3.5
    }
  };

  // Different mock data based on city name for variety
  const cityVariations = {
    'london': { temp: 15, description: 'partly cloudy', icon: '02d', humidity: 70 },
    'tokyo': { temp: 28, description: 'sunny', icon: '01d', humidity: 60 },
    'new york': { temp: 20, description: 'cloudy', icon: '03d', humidity: 75 },
    'paris': { temp: 18, description: 'light rain', icon: '10d', humidity: 80 },
    'mumbai': { temp: 32, description: 'hazy', icon: '50d', humidity: 85 },
    'sydney': { temp: 24, description: 'sunny', icon: '01d', humidity: 55 },
    'washim': { temp: 30, description: 'sunny', icon: '01d', humidity: 50 }
  };

  const cityKey = cityName.toLowerCase();
  if (cityVariations[cityKey]) {
    const variation = cityVariations[cityKey];
    mockData.main.temp = variation.temp;
    mockData.main.feels_like = variation.temp - 2;
    mockData.main.temp_min = variation.temp - 5;
    mockData.main.temp_max = variation.temp + 5;
    mockData.main.humidity = variation.humidity;
    mockData.weather[0].description = variation.description;
    mockData.weather[0].icon = variation.icon;
  }

  return mockData;
};
