# Deliverable-2-Weather-App

A modern, responsive weather application that displays real-time weather data using the API Ninjas Weather API.

## Features

- 🌍 Search weather by city name
- 🌡️ Display current temperature and "feels like" temperature
- 📊 Show min/max temperatures
- 💧 Humidity levels
- 💨 Wind speed and direction
- ☁️ Cloud coverage percentage
- 🌅 Sunrise and sunset times
- 📱 Responsive design for mobile and desktop

## How to Use

1. **Get your API Key:**
   - Visit [https://api-ninjas.com](https://api-ninjas.com)
   - Sign up for a free account
   - Get your API key from your dashboard

2. **Set up the app:**
   - Open `index.html` in your web browser
   - Enter your API Ninjas API key in the input field
   - Click "Save Key" (your key will be stored in browser's local storage)

3. **Search for weather:**
   - Enter a city name in the search box
   - Click "Search" or press Enter
   - View the weather data!

## API Information

This app uses the following API Ninjas endpoints:

- **Weather API:** `https://api.api-ninjas.com/v1/weather?lat={lat}&lon={lon}`
- **Geocoding API:** `https://api.api-ninjas.com/v1/geocoding?city={city}`

## Technologies Used

- HTML5
- CSS3 (with gradient backgrounds and animations)
- Vanilla JavaScript (ES6+)
- API Ninjas Weather & Geocoding APIs

## Files

- `index.html` - Main HTML structure
- `styles.css` - Styling and responsive design
- `script.js` - JavaScript for API integration and functionality

## Local Development

Simply open `index.html` in any modern web browser. No build process or server required!