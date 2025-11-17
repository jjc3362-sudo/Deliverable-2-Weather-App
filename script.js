// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const apiKeyInput = document.getElementById('apiKeyInput');
const saveApiKeyBtn = document.getElementById('saveApiKeyBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const weatherData = document.getElementById('weatherData');

// Weather data elements
const cityName = document.getElementById('cityName');
const temp = document.getElementById('temp');
const feelsLike = document.getElementById('feelsLike');
const minTemp = document.getElementById('minTemp');
const maxTemp = document.getElementById('maxTemp');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const windDegrees = document.getElementById('windDegrees');
const cloudPct = document.getElementById('cloudPct');
const sunrise = document.getElementById('sunrise');
const sunset = document.getElementById('sunset');

// API Configuration
const WEATHER_API_URL = 'https://api.api-ninjas.com/v1/weather';
const GEOCODING_API_URL = 'https://api.api-ninjas.com/v1/geocoding';
const API_KEY_STORAGE = 'apiNinjasKey';

// Load saved API key
window.addEventListener('DOMContentLoaded', () => {
    const savedKey = localStorage.getItem(API_KEY_STORAGE);
    if (savedKey) {
        apiKeyInput.value = savedKey;
    }
});

// Save API Key
saveApiKeyBtn.addEventListener('click', () => {
    const key = apiKeyInput.value.trim();
    if (key) {
        localStorage.setItem(API_KEY_STORAGE, key);
        showError('API Key saved successfully!', 'success');
    } else {
        showError('Please enter a valid API key');
    }
});

// Search button click
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        searchWeather(city);
    } else {
        showError('Please enter a city name');
    }
});

// Enter key press
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            searchWeather(city);
        }
    }
});

// Main search function
async function searchWeather(city) {
    const apiKey = localStorage.getItem(API_KEY_STORAGE);

    if (!apiKey) {
        showError('Please enter and save your API key first');
        return;
    }

    showLoading(true);
    hideError();
    hideWeatherData();

    try {
        // Step 1: Get city coordinates
        const coords = await getCityCoordinates(city, apiKey);

        // Step 2: Get weather data
        const weather = await getWeatherData(coords.lat, coords.lon, apiKey);

        // Step 3: Display weather data
        displayWeatherData(weather, coords.name);

    } catch (err) {
        showError(err.message);
    } finally {
        showLoading(false);
    }
}

// Get city coordinates using geocoding API
async function getCityCoordinates(city, apiKey) {
    try {
        const response = await fetch(`${GEOCODING_API_URL}?city=${encodeURIComponent(city)}`, {
            headers: {
                'X-Api-Key': apiKey
            }
        });

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Invalid API key. Please check your API key and try again.');
            }
            throw new Error(`Geocoding API error: ${response.status}`);
        }

        const data = await response.json();

        if (!data || data.length === 0) {
            throw new Error('City not found. Please check the spelling and try again.');
        }

        const location = data[0];
        return {
            lat: location.latitude,
            lon: location.longitude,
            name: location.name,
            country: location.country
        };
    } catch (err) {
        throw new Error(err.message || 'Failed to get city coordinates');
    }
}

// Get weather data from API
async function getWeatherData(lat, lon, apiKey) {
    try {
        const response = await fetch(`${WEATHER_API_URL}?lat=${lat}&lon=${lon}`, {
            headers: {
                'X-Api-Key': apiKey
            }
        });

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Invalid API key. Please check your API key and try again.');
            }
            throw new Error(`Weather API error: ${response.status}`);
        }

        const data = await response.json();

        if (!data) {
            throw new Error('No weather data available');
        }

        return data;
    } catch (err) {
        throw new Error(err.message || 'Failed to fetch weather data');
    }
}

// Display weather data
function displayWeatherData(weather, city) {
    cityName.textContent = city;
    temp.textContent = weather.temp || '-';
    feelsLike.textContent = weather.feels_like || '-';
    minTemp.textContent = weather.min_temp || '-';
    maxTemp.textContent = weather.max_temp || '-';
    humidity.textContent = weather.humidity ? `${weather.humidity}%` : '-';
    windSpeed.textContent = weather.wind_speed ? `${weather.wind_speed} m/s` : '-';
    windDegrees.textContent = weather.wind_degrees ? `${weather.wind_degrees}°` : '-';
    cloudPct.textContent = weather.cloud_pct ? `${weather.cloud_pct}%` : '-';

    // Format sunrise and sunset times
    if (weather.sunrise) {
        sunrise.textContent = formatUnixTime(weather.sunrise);
    }
    if (weather.sunset) {
        sunset.textContent = formatUnixTime(weather.sunset);
    }

    showWeatherData();
}

// Format Unix timestamp to readable time
function formatUnixTime(unixTimestamp) {
    const date = new Date(unixTimestamp * 1000);
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
}

// Show/hide loading
function showLoading(show) {
    loading.style.display = show ? 'block' : 'none';
}

// Show/hide weather data
function showWeatherData() {
    weatherData.style.display = 'block';
}

function hideWeatherData() {
    weatherData.style.display = 'none';
}

// Show/hide error
function showError(message, type = 'error') {
    error.textContent = message;
    error.style.display = 'block';

    if (type === 'success') {
        error.style.background = '#d4edda';
        error.style.borderColor = '#c3e6cb';
        error.style.color = '#155724';
    } else {
        error.style.background = '#fee';
        error.style.borderColor = '#fcc';
        error.style.color = '#c33';
    }

    // Auto-hide success messages after 3 seconds
    if (type === 'success') {
        setTimeout(() => {
            hideError();
        }, 3000);
    }
}

function hideError() {
    error.style.display = 'none';
}

// Load default city on page load (optional)
window.addEventListener('load', () => {
    const savedKey = localStorage.getItem(API_KEY_STORAGE);
    if (savedKey) {
        // Optionally load a default city
        // searchWeather('London');
    }
});
