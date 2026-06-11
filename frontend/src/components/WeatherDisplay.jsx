import React from 'react';
import { Cloud, Droplets, Sun, Moon, CloudLightning, Snowflake, Wind, Activity, Gauge } from 'lucide-react';

export default function WeatherDisplay({ data, unit }) {
    const { location, temperature, conditionText, windSpeed, humidity, pressure, uv, theme } = data;

    // Convert Celsius temperature to Fahrenheit if selected
    const displayTemp = unit === 'F' ? Math.round((temperature * 9) / 5 + 32) : Math.round(temperature);

    const isDay = theme.endsWith('_day');
    const baseTheme = theme.split('_')[0]; // Extract base weather category (clear, rain, snow, disaster, hot, windy)

    const renderIcon = () => {
        const baseClass = "w-20 h-20 filter drop-shadow-[0_4px_8px_rgba(255,255,255,0.15)] transition-all duration-700 hover:scale-110";
        
        if (baseTheme === 'clear') {
            return isDay 
                ? <Sun className={`${baseClass} icon-sun text-amber-300`} /> 
                : <Moon className={`${baseClass} icon-snow text-sky-200`} />;
        }
        if (baseTheme === 'rain') {
            return <Cloud className={`${baseClass} icon-rain text-sky-300`} />;
        }
        if (baseTheme === 'snow') {
            return <Snowflake className={`${baseClass} icon-snow text-sky-100`} />;
        }
        if (baseTheme === 'disaster') {
            return <CloudLightning className={`${baseClass} icon-disaster text-violet-400`} />;
        }
        if (baseTheme === 'hot') {
            return isDay
                ? <Sun className={`${baseClass} icon-hot text-rose-500`} />
                : <Moon className={`${baseClass} icon-hot text-amber-500`} />;
        }
        if (baseTheme === 'windy') {
            return <Wind className={`${baseClass} icon-rain text-emerald-300`} />;
        }
        
        return <Cloud className={`${baseClass} text-slate-300`} />;
    };

    /**
     * Renders a circular SVG gauge for a progress percentage.
     */
    const renderCircularGauge = (percentage, strokeColor, label, icon) => {
        const radius = 22;
        const circumference = 2 * Math.PI * radius; // ~138.2
        const strokeDashoffset = circumference - (Math.min(100, Math.max(0, percentage)) / 100) * circumference;

        return (
            <div className="flex flex-col items-center gap-2 bg-white/5 border border-white/5 rounded-2xl p-4 hover:bg-white/10 transition-colors duration-300">
                <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="w-full h-full gauge-svg absolute inset-0" viewBox="0 0 52 52">
                        <circle 
                            cx="26" 
                            cy="26" 
                            r={radius} 
                            className="gauge-track" 
                            strokeWidth="3.5" 
                            fill="none" 
                        />
                        <circle 
                            cx="26" 
                            cy="26" 
                            r={radius} 
                            className="gauge-fill" 
                            strokeWidth="3.5" 
                            fill="none" 
                            stroke={strokeColor} 
                            strokeDasharray={circumference} 
                            strokeDashoffset={strokeDashoffset} 
                            strokeLinecap="round" 
                        />
                    </svg>
                    <div className="z-10 text-white/90">
                        {icon}
                    </div>
                </div>
                <div className="text-center">
                    <span className="text-xs text-white/40 block font-medium uppercase tracking-wider mb-0.5">{label}</span>
                    <span className="text-base font-semibold text-white">
                        {percentage}%
                    </span>
                </div>
            </div>
        );
    };

    // Prepare gauge values
    const windPercentage = Math.round((windSpeed / 80) * 100); // Normalize wind up to 80 km/h
    const uvPercentage = Math.round((uv / 12) * 100); // UV index goes from 0-12
    // Normal atmospheric pressure is around 950 - 1050. Let's map it.
    const pressurePercentage = Math.round(((pressure - 950) / 100) * 100);

    return (
        <div className={`glass-card theme-glow-${baseTheme} flex flex-col justify-between h-full relative overflow-hidden group`}>
            {/* Ambient background blur accent */}
            <div className={`absolute -right-24 -top-24 w-60 h-60 rounded-full filter blur-[80px] opacity-20 transition-all duration-1000 group-hover:scale-125
                ${baseTheme === 'clear' ? 'bg-amber-400' : ''}
                ${baseTheme === 'rain' ? 'bg-sky-400' : ''}
                ${baseTheme === 'snow' ? 'bg-sky-100' : ''}
                ${baseTheme === 'disaster' ? 'bg-red-500' : ''}
                ${baseTheme === 'hot' ? 'bg-rose-500' : ''}
                ${baseTheme === 'windy' ? 'bg-emerald-400' : ''}
            `} />

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                <div className="text-center md:text-left">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white drop-shadow-sm mb-1 font-outfit">
                        {location}
                    </h2>
                    <p className="text-lg sm:text-xl text-sky-200/80 font-medium capitalize tracking-wide">
                        {conditionText}
                    </p>
                </div>
                <div className="self-center md:self-auto flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-wider text-white/60">
                    <span className={`w-2 h-2 rounded-full 
                        ${baseTheme === 'clear' ? 'bg-amber-400' : ''}
                        ${baseTheme === 'rain' ? 'bg-sky-400' : ''}
                        ${baseTheme === 'snow' ? 'bg-sky-100' : ''}
                        ${baseTheme === 'disaster' ? 'bg-red-500 animate-pulse' : ''}
                        ${baseTheme === 'hot' ? 'bg-rose-500 animate-pulse' : ''}
                        ${baseTheme === 'windy' ? 'bg-emerald-400 animate-bounce' : ''}
                    `} />
                    {baseTheme} ({isDay ? 'day' : 'night'})
                </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-around my-6 sm:my-8 gap-6">
                <div className="flex-shrink-0 animate-[float_6s_ease-in-out_infinite]">
                    {renderIcon()}
                </div>
                <div className="flex items-start">
                    <span className="text-7xl sm:text-8xl md:text-9xl font-extrabold leading-none text-white tracking-tighter drop-shadow-md select-none">
                        {displayTemp}
                    </span>
                    <span className="text-3xl md:text-4xl font-light mt-1.5 sm:mt-3 ml-1 text-white/70 select-none">
                        °{unit}
                    </span>
                </div>
            </div>

            {/* Premium circular gauge grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-white/10 mt-4">
                {renderCircularGauge(Math.max(0, Math.min(100, windPercentage)), '#38bdf8', 'Wind', <Wind size={20} className="text-sky-300" />)}
                {renderCircularGauge(humidity, '#10b981', 'Humidity', <Droplets size={20} className="text-emerald-400" />)}
                {renderCircularGauge(Math.max(0, Math.min(100, pressurePercentage)), '#f59e0b', 'Pressure', <Gauge size={20} className="text-amber-400" />)}
                {renderCircularGauge(Math.max(0, Math.min(100, uvPercentage)), '#fb7185', 'UV Index', <Activity size={20} className="text-rose-400" />)}
            </div>
        </div>
    );
}
