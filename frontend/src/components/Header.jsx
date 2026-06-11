import React, { useState } from 'react';
import { Search, MapPin, History } from 'lucide-react';

export default function Header({ onSearch, onLocate, unit, toggleUnit, recentSearches = [], onSelectRecent }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [showRecent, setShowRecent] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            onSearch(searchTerm);
            setSearchTerm('');
            setShowRecent(false);
        }
    };

    return (
        <header className="glass-card mb-6 py-4 px-6 flex flex-col gap-4 relative z-50">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                {/* Branding with custom Logo */}
                <div className="flex items-center gap-3">
                    <svg className="w-10 h-10 filter drop-shadow-md" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="41" cy="23" r="13" fill="url(#headerSunGrad)" />
                        <circle cx="41" cy="23" r="17" fill="url(#headerSunGlow)" opacity="0.4" />
                        <path d="M46 38c0 5.523-4.477 10-10 10H20c-6.627 0-12-5.373-12-12 0-5.836 4.16-10.702 9.697-11.79A10.003 10.003 0 0 1 26 16c4.605 0 8.484 3.1 9.642 7.303C36.438 23.1 37.207 23 38 23c4.418 0 8 3.582 8 8 0 .341-.021.678-.063 1.008C49.439 32.748 52 35.074 52 38c0 3.314-2.686 6-6 6h-1" fill="url(#headerCloudGrad)" />
                        <path d="M46 38c0 5.523-4.477 10-10 10H20c-6.627 0-12-5.373-12-12 0-5.836 4.16-10.702 9.697-11.79A10.003 10.003 0 0 1 26 16c4.605 0 8.484 3.1 9.642 7.303C36.438 23.1 37.207 23 38 23c4.418 0 8 3.582 8 8 0 .341-.021.678-.063 1.008C49.439 32.748 52 35.074 52 38c0 3.314-2.686 6-6 6h-1" stroke="white" strokeWidth="1.2" strokeOpacity="0.4" />
                        <defs>
                            <linearGradient id="headerSunGrad" x1="28" y1="10" x2="54" y2="36" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#FFD269" />
                                <stop offset="100%" stopColor="#FF5E36" />
                            </linearGradient>
                            <radialGradient id="headerSunGlow" cx="41" cy="23" r="17" fx="41" fy="23" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#FFB300" stopOpacity={1} />
                                <stop offset="100%" stopColor="#FF5E36" stopOpacity={0} />
                            </radialGradient>
                            <linearGradient id="headerCloudGrad" x1="8" y1="20" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.95} />
                                <stop offset="100%" stopColor="#CBD5E1" stopOpacity={0.75} />
                            </linearGradient>
                        </defs>
                    </svg>
                    <h1 className="text-3xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-emerald-300 to-sky-300 font-outfit">
                        Mausam
                    </h1>
                </div>

                {/* Controls & Search */}
                <div className="flex flex-wrap w-full md:w-auto items-center justify-end gap-3">
                    {/* Unit Toggle Button */}
                    <button
                        onClick={toggleUnit}
                        className="relative flex items-center justify-between w-18 h-9 bg-white/10 border border-white/20 rounded-full px-1.5 cursor-pointer hover:bg-white/15 transition-all"
                        title={`Switch to ${unit === 'C' ? 'Fahrenheit' : 'Celsius'}`}
                    >
                        <span className={`absolute top-1 left-1 w-7 h-7 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full shadow-md transition-transform duration-300 ${unit === 'F' ? 'translate-x-9' : 'translate-x-0'}`} />
                        <span className={`text-xs font-semibold z-10 w-7 text-center transition-colors duration-300 ${unit === 'C' ? 'text-black' : 'text-white/60'}`}>°C</span>
                        <span className={`text-xs font-semibold z-10 w-7 text-center transition-colors duration-300 ${unit === 'F' ? 'text-black' : 'text-white/60'}`}>°F</span>
                    </button>

                    {/* Geolocation Button */}
                    <button 
                        onClick={onLocate}
                        title="Use Current Location"
                        className="p-2 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:scale-105 transition-all text-sky-300 flex items-center justify-center cursor-pointer"
                    >
                        <MapPin size={18} />
                    </button>

                    {/* Search Form */}
                    <div className="relative flex-1 md:w-64 max-w-md">
                        <form onSubmit={handleSearch} className="relative">
                            <input 
                                type="text" 
                                placeholder="Search city..." 
                                className="w-full bg-white/10 border border-white/20 rounded-full py-2 pl-4 pr-10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-sky-400/50 transition-all font-outfit text-sm"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onFocus={() => setShowRecent(true)}
                                onBlur={() => setTimeout(() => setShowRecent(false), 200)}
                            />
                            <button type="submit" className="absolute right-3 top-2.5 text-white/70 hover:text-white transition-colors cursor-pointer">
                                <Search size={16} />
                            </button>
                        </form>
                        
                        {/* Auto-suggest recent searches dropdown */}
                        {showRecent && recentSearches.length > 0 && (
                            <div className="absolute left-0 right-0 mt-2 bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl z-50 flex flex-col gap-1">
                                <span className="text-white/40 text-xs px-3 py-1 flex items-center gap-1.5 font-medium border-b border-white/5 mb-1"><History size={12}/> Recent Searches</span>
                                {recentSearches.map((city, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => onSelectRecent(city)}
                                        className="w-full text-left text-white/80 hover:text-white hover:bg-white/10 rounded-xl px-3 py-2 text-sm transition-all flex items-center gap-2 cursor-pointer"
                                    >
                                        <MapPin size={14} className="text-white/30" />
                                        {city}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Recent Search Chips (always visible for quick clicks) */}
            {recentSearches.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/5">
                    <span className="text-xs text-white/40 font-medium">Quick links:</span>
                    {recentSearches.map((city, idx) => (
                        <button
                            key={idx}
                            onClick={() => onSelectRecent(city)}
                            className="text-xs bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 hover:text-white rounded-full px-3 py-1.5 transition-all flex items-center gap-1 cursor-pointer"
                        >
                            {city}
                        </button>
                    ))}
                </div>
            )}
        </header>
    );
}
