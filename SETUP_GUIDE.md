# Quick Setup Guide - Weather App

## Step-by-Step API Key Setup

### Step 1: Get Your Free API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Click on "Sign Up" (top right corner)
3. Create a free account
4. After signing up, go to your account dashboard
5. Navigate to "API Keys" section
6. Copy your API key (it will look something like: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)

### Step 2: Configure the API Key

**Option A: Using .env file (Recommended)**

1. In the `weather-app` folder, create a new file named `.env`
2. Add this line to the file:
   ```
   REACT_APP_WEATHER_API_KEY=your_actual_api_key_here
   ```
3. Replace `your_actual_api_key_here` with the API key you copied
4. Save the file
5. **Important:** Restart your development server (stop with Ctrl+C and run `npm start` again)

**Option B: Direct Configuration (Not Recommended for Production)**

If you can't use .env file, you can directly edit `src/App.js`:
- Find line 31 where it says: `const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;`
- Change it to: `const API_KEY = 'your_actual_api_key_here';`
- Replace `your_actual_api_key_here` with your actual API key

### Step 3: Verify It Works

1. Make sure your development server is running: `npm start`
2. The app should load without the "Invalid API key" error
3. Try searching for a city like "London" or "Tokyo"
4. You should see weather data displayed

## Troubleshooting

### Error: "Invalid API key"
- Make sure you copied the entire API key correctly
- Check that there are no extra spaces in the .env file
- Restart the development server after adding/changing the API key
- Verify your API key is active in your OpenWeatherMap account

### Error: "API key not configured"
- Make sure the .env file is in the `weather-app` folder (same level as package.json)
- Check that the variable name is exactly: `REACT_APP_WEATHER_API_KEY`
- Make sure there are no quotes around the API key value in .env file

### Still Having Issues?
- Check the browser console for detailed error messages
- Verify your API key at: https://home.openweathermap.org/api_keys
- Make sure your account is activated (check your email)
