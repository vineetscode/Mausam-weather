import React, { useEffect, useState, Suspense, lazy } from 'react';
import { useWeather } from './hooks/useWeather';
import Header from './components/Header';
import Footer from './components/Footer';
import WeatherDisplay from './components/WeatherDisplay';
import Alerts from './components/Alerts';
import SurvivalTips from './components/SurvivalTips';
import AstroCard from './components/AstroCard';
import LocalClock from './components/LocalClock';
import { Loader2, AlertCircle } from 'lucide-react';

// Lazy load larger components for improved bundle performance and faster FCP
const RadarView = lazy(() => import('./components/RadarView'));
const HourlyForecast = lazy(() => import('./components/HourlyForecast'));
const DailyForecast = lazy(() => import('./components/DailyForecast'));

function App() {
    const { data, loading, error, fetchWeather, fetchByLocation } = useWeather();
    const [bgImage, setBgImage] = useState('/clear.png');
    const [unit, setUnit] = useState('C'); // 'C' for Celsius, 'F' for Fahrenheit
    const [recentSearches, setRecentSearches] = useState([]);

    // Load recent searches from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem('mausam_searches');
        if (stored) {
            try {
                setRecentSearches(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse search history", e);
            }
        }
    }, []);

    // Update background image based on the weather theme returned by the backend
    useEffect(() => {
        if (data?.theme) {
            // Image preloader to avoid layout background flashes
            const img = new Image();
            img.src = `/${data.theme}.png`;
            img.onload = () => setBgImage(`/${data.theme}.png`);
        }

        // Add queried location to recent searches
        if (data?.location) {
            // Shorten location name to just City and Country/Region for the chip
            const parts = data.location.split(',');
            const cityKey = parts[0].trim();
            
            setRecentSearches(prev => {
                const filtered = prev.filter(c => c.toLowerCase() !== cityKey.toLowerCase());
                const updated = [cityKey, ...filtered].slice(0, 4); // Keep last 4 searches
                localStorage.setItem('mausam_searches', JSON.stringify(updated));
                return updated;
            });
        }
    }, [data]);

    const toggleUnit = () => {
        setUnit(prev => (prev === 'C' ? 'F' : 'C'));
    };

    const handleSelectRecent = (city) => {
        fetchWeather(city);
    };

    return (
        <div 
            className="min-h-screen w-full bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out relative flex flex-col font-outfit" 
            style={{ backgroundImage: `url(${bgImage})` }}
        >
            {/* Soft dark overlay for text contrast and readability */}
            <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] z-0" />
            
            <main className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 py-6 w-full flex-1 flex flex-col gap-6">
                
                {/* Header Navbar with search, geolocation, and unit switcher */}
                <Header 
                    onSearch={fetchWeather} 
                    onLocate={fetchByLocation} 
                    unit={unit} 
                    toggleUnit={toggleUnit}
                    recentSearches={recentSearches}
                    onSelectRecent={handleSelectRecent}
                />

                {/* Loading state indicator */}
                {loading && (
                    <div className="glass-card flex flex-col items-center justify-center text-center gap-4 py-20 px-8 mx-auto max-w-md w-full my-auto transition-all animate-pulse">
                        <Loader2 className="animate-spin text-sky-400" size={48} />
                        <p className="text-lg text-white/80 font-medium">Reading weather parameters...</p>
                    </div>
                )}

                {/* Error handling card */}
                {error && !loading && (
                    <div className="glass-card severity-high flex flex-col items-center justify-center text-center gap-4 py-16 px-8 mx-auto max-w-xl mt-12">
                        <AlertCircle className="text-red-400" size={48} />
                        <h2 className="text-2xl font-semibold text-white">Something went wrong</h2>
                        <p className="text-white/85 text-sm sm:text-base">{error}</p>
                        <button 
                            onClick={fetchByLocation}
                            className="mt-4 px-6 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white text-sm font-medium transition-all cursor-pointer"
                        >
                            Retry current location
                        </button>
                    </div>
                )}

                {/* Interactive Dashboard Content */}
                {!loading && !error && data && (
                    <div className="flex flex-col gap-6 flex-1 animate-[fadeIn_0.5s_ease-out_1]">
                        
                        {/* Upper row: Core weather stats, clock, astro & radar */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                            {/* Main Weather Metric Displays */}
                            <div className="lg:col-span-8 flex flex-col gap-6">
                                <WeatherDisplay data={data} unit={unit} />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <AstroCard astro={data.astro} localtime={data.localtime} />
                                    <LocalClock localtimeStr={data.localtime} theme={data.theme} />
                                </div>
                            </div>
                            
                            {/* Alerts & Live Windy Radar */}
                            <div className="lg:col-span-4 flex flex-col gap-6">
                                <Alerts alert={data.alert} />
                                <Suspense fallback={
                                    <div className="glass-card h-80 flex flex-col items-center justify-center gap-2">
                                        <Loader2 className="animate-spin text-white/40" />
                                        <span className="text-sm text-white/40">Loading Radar Map...</span>
                                    </div>
                                }>
                                    <RadarView lat={data.lat} lon={data.lon} />
                                </Suspense>
                            </div>
                        </div>

                        {/* Mid Row: Advice notifications and Hourly forecast */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                            <div className="lg:col-span-8 flex flex-col">
                                <Suspense fallback={
                                    <div className="glass-card h-48 flex flex-col items-center justify-center gap-2">
                                        <Loader2 className="animate-spin text-white/40" />
                                        <span className="text-sm text-white/40">Loading Hourly Forecast...</span>
                                    </div>
                                }>
                                    <HourlyForecast hourly={data.hourly} unit={unit} />
                                </Suspense>
                            </div>
                            <div className="lg:col-span-4 flex flex-col">
                                <SurvivalTips tips={data.tips} />
                            </div>
                        </div>

                        {/* Lower Row: 7-day extended forecast */}
                        <div className="grid grid-cols-1">
                            <Suspense fallback={
                                <div className="glass-card h-64 flex flex-col items-center justify-center gap-2">
                                    <Loader2 className="animate-spin text-white/40" />
                                    <span className="text-sm text-white/40">Loading Weekly Forecast...</span>
                                </div>
                            }>
                                <DailyForecast daily={data.daily} unit={unit} />
                            </Suspense>
                        </div>

                    </div>
                )}

                <Footer />
            </main>
        </div>
    );
}

export default App;
