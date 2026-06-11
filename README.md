# ☀️ Mausam (Atmosphere) - Premium Weather Dashboard

Mausam (meaning *Weather* in Hindi) is a premium, highly interactive, and visually stunning full-stack weather dashboard. Built using **React 19**, **Vite**, **Express**, and **Tailwind CSS**, it features dynamic weather-responsive layouts, custom-built SVG circular gauges, Apple Weather-style temperature span bars, and an astronomical sun path timeline.

The project is fully structured and optimized to run both as a local Node/Express application and as a zero-config, single-click deployment on **Netlify Serverless Functions**.

---

## 🌟 Key Features

*   **Adaptive Day/Night Themes**: The application shifts its visual styling, glowing accents, and background wallpapers depending on the queried city's current local time (day/night) and weather conditions (Hot, Clear, Windy, Rain, Snow, Storm/Disaster). 12 cinematic generated background scenes are included.
*   **Context-Aware Weather Symbols**: Renders practical and contextually accurate iconography (e.g., a spinning sun during sunny days, a glowing moon during clear/hot nights, and active breeze waves for windy climates).
*   **Circular SVG Metric Gauges**: Built-in, responsive SVG circular gauges that animate to represent Wind Speed, Humidity, Atmospheric Pressure, and UV Index.
*   **Apple Weather-style Weekly Range Bars**: An interactive daily forecast displaying where each day's temperature span fits relative to the overall week's highs and lows.
*   **Solar Arc Astro Timeline**: A mathematically precise dashed SVG arc that dynamically maps the sun's altitude and position based on sunrise, sunset, and queried local times. Automatically switches to a night moon indicator during night cycles.
*   **Interactive Live Radar Map**: An embedded, responsive, coordinate-centered live radar feed powered by Windy.com.
*   **Search History & Autocomplete**: Remembers the last 4 searched locations using `localStorage` for rapid quick-link retrieval, accompanied by a recent search suggestions dropdown.
*   **Unit Conversion**: A sliding toggle control that dynamically converts all temperatures across the dashboard between Celsius (°C) and Fahrenheit (°F).
*   **Optimized Performance**: Employs gzip compression middleware on server responses, local request caching (10-minute TTL) to minimize third-party API limits, and lazy-loading for heavier interactive components (Radar, Forecasts).

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Core** | React 19, Vite, Tailwind CSS, Lucide React, Axios |
| **Backend Core** | Node.js, Express, `node-cache`, `compression`, `cors`, `serverless-http` |
| **External API** | [WeatherAPI.com](https://www.weatherapi.com/) |
| **Serverless Deployment** | Netlify Functions, Node.js runtime |

---

## 📂 Project Structure

```text
Mausam/
├── backend/                  # Local Express backend server
│   ├── server.js             # Main server logic and caching
│   ├── package.json          # Node dependencies
│   └── .env                  # WeatherAPI key configuration (local only)
│
├── frontend/                 # Vite + React Single-Page Application
│   ├── netlify/              # Serverless Functions folder
│   │   └── functions/
│   │       └── server.js     # Netlify function wrapper (runs express app serverless)
│   ├── public/               # Background wallpapers, favicons, logos
│   ├── src/                  # React source code
│   │   ├── components/       # Weather cards, Astro curves, gauges, header, footer
│   │   ├── hooks/            # useWeather fetching & Geolocation hook
│   │   ├── App.jsx           # Main coordinator & layout wrapper
│   │   ├── index.css         # Base styles, scrollbars, dynamic theme definitions
│   │   └── main.jsx          # Entry point
│   ├── tailwind.config.js    # Tailwind configuration
│   ├── vite.config.js        # Vite build configurations with dev-server API proxy
│   └── package.json          # Combined dependencies for Vite & Netlify builder
│
├── netlify.toml              # Root redirection & Netlify build settings
└── .gitignore                # Shields credentials (.env) & node folders
```

---

## 💻 Local Development Setup

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 1. Configure the API Key
Get a free weather API key from [WeatherAPI.com](https://www.weatherapi.com/). Create a `.env` file in the `backend/` folder and paste your key:
```env
WEATHER_API_KEY=your_api_key_here
```

### 2. Start the Backend Server
Navigate to the `backend` directory, install packages, and boot the server:
```bash
cd backend
npm install
node server.js
```
The server will start running on `http://localhost:5000`.

### 3. Start the Frontend Dev Server
In a new terminal window, navigate to the `frontend` folder, install packages, and boot Vite:
```bash
cd frontend
npm install
npm run dev
```
Open **[http://localhost:5173/](http://localhost:5173/)** in your browser. The Vite server is configured to proxy all `/api/*` queries to the local backend automatically.

---

## ☁️ Netlify Deployment Guide

The workspace is configured to deploy directly to Netlify as a single project using **Netlify Serverless Functions** for the API proxy layer.

1.  **Push to GitHub**: Make sure all changes are committed and pushed to your remote repository.
2.  **Import to Netlify**:
    *   Sign in to the [Netlify Dashboard](https://app.netlify.com/).
    *   Click **Add new site** > **Import an existing project** and link your GitHub repository.
3.  **Deploy Settings**: Netlify will auto-detect the root `netlify.toml` configurations:
    *   **Base directory**: `frontend`
    *   **Build command**: `npm run build`
    *   **Publish directory**: `dist`
4.  **Environment Variables**:
    *   In the Netlify dashboard, navigate to **Site Settings > Environment Variables**.
    *   Add a new variable named `WEATHER_API_KEY` and set it to your WeatherAPI key: `1a75c3f5b7974fc4ac440853252112`.
5.  **Trigger Deploy**: Click **Deploy site**. Netlify will build the production assets, package the Express backend as a serverless function, and deploy your site in seconds!

---

## 📜 Credits & License

*   Weather data provided by [WeatherAPI.com](https://www.weatherapi.com/).
*   Live radar maps powered by [Windy.com](https://www.windy.com/).
*   Developed by **Vineet Singh**. Licensed under the MIT License.
