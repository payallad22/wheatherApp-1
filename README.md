# Weather App - Professional Portfolio Project

A beautiful, modern weather application built with React. This app displays real-time weather information for any city worldwide.

## Features

- 🌤️ Real-time weather data
- 🔍 City search functionality
- 📱 Fully responsive design
- 🎨 Modern, beautiful UI with smooth animations
- ⚡ Fast and lightweight
- 🌍 Supports cities worldwide

## Technologies Used

- React 18.2.0
- CSS3 (with animations and gradients)
- OpenWeatherMap API

## Setup Instructions

1. **Install Dependencies**
   ```bash
   cd weather-app
   npm install
   ```

2. **Get API Key (REQUIRED)**
   - Sign up for a free API key at [OpenWeatherMap](https://openweathermap.org/api)
   - Create a `.env` file in the `weather-app` directory
   - Add your API key: `REACT_APP_WEATHER_API_KEY=your_api_key_here`
   - **Important:** Replace `your_api_key_here` with your actual API key from OpenWeatherMap
   - See `SETUP_GUIDE.md` for detailed step-by-step instructions

3. **Run the Application**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

4. **Build for Production**
   ```bash
   npm run build
   ```

## API Configuration

The app uses OpenWeatherMap's free tier API. To configure:

1. Get your API key from [OpenWeatherMap](https://openweathermap.org/api)
2. Create a `.env` file in the `weather-app` root directory
3. Add: `REACT_APP_WEATHER_API_KEY=your_api_key_here`
4. Restart the development server

**Note:** The `.env` file is already in `.gitignore` to keep your API key secure.

## Project Structure

```
weather-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── SearchBar.js
│   │   ├── SearchBar.css
│   │   ├── WeatherCard.js
│   │   ├── WeatherCard.css
│   │   ├── LoadingSpinner.js
│   │   ├── LoadingSpinner.css
│   │   ├── ErrorMessage.js
│   │   └── ErrorMessage.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Features in Detail

### Search Functionality
- Enter any city name to get weather information
- Real-time search with error handling
- Beautiful search interface

### Weather Display
- Current temperature with weather icon
- Weather description
- Feels like temperature
- Min/Max temperatures
- Humidity percentage
- Wind speed

### User Experience
- Loading states with spinner
- Error messages for invalid cities
- Smooth animations and transitions
- Responsive design for all devices

## Customization

You can easily customize:
- Colors in CSS files
- API endpoint in `App.js`
- Weather units (currently Celsius)
- Additional weather data fields

## License

This project is open source and available for portfolio use.

## Author

Built for professional portfolio and placement purposes.
