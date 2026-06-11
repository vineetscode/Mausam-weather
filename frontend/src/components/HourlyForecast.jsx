import React from 'react';

export default function HourlyForecast({ hourly, unit }) {
    if (!hourly || hourly.length === 0) return null;

    return (
        <div className="glass-card mb-6 overflow-hidden">
            <h3 className="text-lg font-semibold text-white/90 tracking-wide mb-4 flex items-center gap-2">
                24-Hour Forecast
            </h3>
            
            <div className="flex gap-4 overflow-x-auto pb-3 pt-1 scrollbar-thin">
                {hourly.map((hour, idx) => {
                    // Extract time string like "15:00" from "2023-11-23 15:00"
                    const timeString = hour.time.split(' ')[1];
                    const isNow = idx === 0;

                    // Convert Celsius temperature on-the-fly based on active unit
                    const displayTemp = unit === 'F' ? Math.round((hour.temp * 9) / 5 + 32) : Math.round(hour.temp);

                    return (
                        <div 
                            key={idx} 
                            className={`flex flex-col items-center justify-center min-w-[76px] sm:min-w-[82px] p-3 rounded-2xl transition-all duration-300 hover:scale-105 select-none
                                ${isNow 
                                    ? 'bg-gradient-to-b from-sky-400/20 to-sky-600/10 border border-sky-400/30 shadow-[0_0_15px_rgba(56,189,248,0.15)]' 
                                    : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/15'
                                }
                            `}
                        >
                            <span className={`text-[10px] sm:text-xs font-semibold mb-2 
                                ${isNow ? 'text-sky-300' : 'text-white/50'}
                            `}>
                                {isNow ? 'Now' : timeString}
                            </span>
                            
                            <img 
                                src={hour.icon} 
                                alt={hour.conditionText} 
                                className="w-10 h-10 object-contain mb-2 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]"
                                loading="lazy"
                            />
                            
                            <span className="text-white font-bold text-base sm:text-lg">
                                {displayTemp}°
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
