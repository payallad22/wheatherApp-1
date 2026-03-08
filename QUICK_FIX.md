# Quick Fix for "Invalid API Key" Error

## Immediate Solution:

1. **Create a `.env` file** in the `weather-app` folder (same folder as `package.json`)

2. **Add this line** to the `.env` file:
   ```
   REACT_APP_WEATHER_API_KEY=your_api_key_here
   ```

3. **Get your API key:**
   - Visit: https://openweathermap.org/api
   - Sign up for a free account
   - Go to API Keys section in your account
   - Copy your API key

4. **Replace `your_api_key_here`** in the `.env` file with your actual API key

5. **Restart the server:**
   - Stop the current server (Ctrl+C)
   - Run `npm start` again

## Example .env file content:
```
REACT_APP_WEATHER_API_KEY=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
```

**Note:** The API key above is just an example. Use your own key from OpenWeatherMap.

## Need More Help?
See `SETUP_GUIDE.md` for detailed instructions with screenshots and troubleshooting.
