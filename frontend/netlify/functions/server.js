// Only load dotenv local variables in development environments
if (process.env.NODE_ENV !== 'production') {
    try {
        require('dotenv').config();
    } catch (e) {
        console.warn('dotenv failed to load dynamically: ', e.message);
    }
}
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const compression = require('compression');
const NodeCache = require('node-cache');
const serverless = require('serverless-http');

const app = express();

// Enable standard middleware
app.use(cors());
app.use(express.json());
app.use(compression());

// Initialize weather cache (10 minutes TTL)
const weatherCache = new NodeCache({ stdTTL: 600 });
const WEATHER_API_KEY = process.env.WEATHER_API_KEY;

function determineWeatherTheme(code, temp, isDay, windSpeed) {
    const period = isDay ? 'day' : 'night';
    
    // Extreme Heat
    if (temp >= 38 && isDay) {
        return { 
            theme: 'hot_day', 
            tips: [
                "Extreme heat detected. Stay indoors in air-conditioned environments.",
                "Drink plenty of water. Avoid caffeinated or sugary beverages.",
                "Avoid strenuous outdoor activities, especially during peak solar hours."
            ] 
        };
    }
    if (temp >= 38 && !isDay) {
        return {
            theme: 'hot_night',
            tips: [
                "Warm night conditions. Keep rooms ventilated or use air conditioning.",
                "Stay hydrated even during sleep.",
                "Dress in light, breathable sleepwear."
            ]
        };
    }
    
    // Windy (defined by wind speed >= 25 km/h)
    if (windSpeed >= 25) {
        return {
            theme: `windy_${period}`,
            tips: [
                "High winds detected. Watch out for flying debris.",
                "Secure loose outdoor objects like patio furniture.",
                "Be cautious when driving high-profile vehicles on open roads."
            ]
        };
    }
    
    // Severe Thunderstorm / Disaster
    if (code === 1087 || (code >= 1273 && code <= 1282)) {
        return { 
            theme: `disaster_${period}`, 
            tips: [
                "Thunderstorms in progress. Seek indoor shelter immediately.",
                "Unplug sensitive electrical devices to prevent power surge damage.",
                "Keep away from windows, balconies, and metal structures."
            ] 
        };
    }

    // Snowy / Freezing
    if (code === 1066 || code === 1114 || code === 1117 || (code >= 1210 && code <= 1264)) {
        return { 
            theme: `snow_${period}`, 
            tips: [
                "Freezing temperatures. Bundle up in warm layers.",
                "Be aware of ice patches and black ice on pathways.",
                "Keep home heating systems running and car emergency kits ready."
            ] 
        };
    }

    // Rainy / Drizzle
    if ((code >= 1063 && code <= 1072) || (code >= 1150 && code <= 1207)) {
        return { 
            theme: `rain_${period}`, 
            tips: [
                "Wet weather observed. Keep an umbrella or raincoat close.",
                "Watch out for slippery surfaces and roads while driving.",
                "Avoid waterlogged areas and localized flooding paths."
            ] 
        };
    }

    // Default Clear/Mild
    return { 
        theme: `clear_${period}`, 
        tips: isDay ? [
            "The sky is clear. It's a perfect day for outdoor activities.",
            "Apply sunscreen (SPF 30+) if you plan to stay under the sun.",
            "Keep sunglasses handy to protect your eyes from UV rays."
        ] : [
            "Conditions are clear tonight. Have a peaceful rest!",
            "Temperatures are cool. Cozy up inside.",
            "Great night for stargazing if sky visibility is high."
        ]
    };
}

// Router to handle weather logic
const router = express.Router();

router.get('/weather', async (req, res) => {
    const { q } = req.query;
    
    if (!q) {
        return res.status(400).json({ error: 'Missing query parameter (city or coordinates)' });
    }
    if (!WEATHER_API_KEY) {
        return res.status(500).json({ error: 'Mausam API key is not configured on the server.' });
    }

    const cacheKey = q.toLowerCase().trim();
    
    // Check local cache
    if (weatherCache.has(cacheKey)) {
        console.log(`[Cache Hit] Serving weather for: ${cacheKey}`);
        return res.json(weatherCache.get(cacheKey));
    }

    console.log(`[Cache Miss] Fetching fresh data for: ${cacheKey}`);
    try {
        const weatherUrl = `http://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=${encodeURIComponent(q)}&days=7&aqi=no&alerts=yes`;
        const response = await axios.get(weatherUrl);
        const data = response.data;
        
        const current = data.current;
        const location = data.location;
        const forecast = data.forecast;
        const alertsData = data.alerts?.alert || [];

        const temp = current.temp_c;
        const code = current.condition.code;
        const isDay = current.is_day;
        const windSpeed = current.wind_kph;
        const { theme, tips } = determineWeatherTheme(code, temp, isDay, windSpeed);

        // Process alerts
        let alertObj = null;
        if (alertsData.length > 0) {
            const firstAlert = alertsData[0];
            alertObj = {
                title: firstAlert.headline || firstAlert.event || "Weather Alert",
                severity: firstAlert.severity === 'Extreme' ? 'high' : 'medium',
                msg: firstAlert.desc || "Please check local channels for more details."
            };
        } else if ([1087, 1273, 1276, 1279, 1282].includes(code)) {
            alertObj = { title: "Severe Thunderstorm Warning", severity: "high", msg: "High winds and lightning in the area." };
        } else if (temp >= 40) {
            alertObj = { title: "Extreme Heat Advisory", severity: "high", msg: "Temperatures are dangerously high." };
        }

        // Generate hourly forecast (24 hours)
        const currentEpoch = current.last_updated_epoch;
        const hourlyForecast = [];
        for (const day of forecast.forecastday) {
            for (const hour of day.hour) {
                if (hour.time_epoch >= currentEpoch && hourlyForecast.length < 24) {
                    hourlyForecast.push({
                        time: hour.time,
                        temp: hour.temp_c,
                        conditionText: hour.condition.text,
                        icon: 'https:' + hour.condition.icon
                    });
                }
            }
        }

        // Generate daily forecast (7 days)
        const dailyForecast = forecast.forecastday.map(day => ({
            date: day.date,
            maxTemp: day.day.maxtemp_c,
            minTemp: day.day.mintemp_c,
            conditionText: day.day.condition.text,
            icon: 'https:' + day.day.condition.icon
        }));

        const finalResponseObj = {
            location: `${location.name}, ${location.region || location.country}`,
            lat: location.lat,
            lon: location.lon,
            localtime: location.localtime,
            astro: forecast.forecastday[0]?.astro || {},
            temperature: temp,
            conditionText: current.condition.text,
            windSpeed: current.wind_kph,
            humidity: current.humidity,
            pressure: current.pressure_mb,
            uv: current.uv,
            theme,
            tips,
            alert: alertObj,
            rawCode: code,
            hourly: hourlyForecast,
            daily: dailyForecast
        };

        // Cache the processed result
        weatherCache.set(cacheKey, finalResponseObj);

        return res.json(finalResponseObj);
    } catch (error) {
        console.error("Error fetching weather data:", error?.response?.data || error.message);
        return res.status(500).json({ error: 'Failed to fetch weather data from WeatherAPI' });
    }
});

// Configure resilient routes
app.use('/api', router);
app.use('/.netlify/functions/server', router);
app.use('/', router);

// Export for serverless environment
module.exports.handler = serverless(app);
