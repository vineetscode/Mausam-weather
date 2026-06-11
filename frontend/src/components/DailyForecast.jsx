import React from 'react';

export default function DailyForecast({ daily, unit }) {
    if (!daily || daily.length === 0) return null;

    // Find the absolute minimum and maximum temperatures across the entire week's forecast.
    // This is required to draw the relative progress bars (Apple Weather style).
    const weekMin = Math.min(...daily.map(d => d.minTemp));
    const weekMax = Math.max(...daily.map(d => d.maxTemp));
    const totalWeekSpan = weekMax - weekMin;

    return (
        <div className="glass-card">
            <h3 className="text-lg font-semibold text-white/90 tracking-wide mb-4 flex items-center gap-2">
                Weekly Forecast
            </h3>
            
            <div className="flex flex-col gap-3">
                {daily.map((day, idx) => {
                    const dateObj = new Date(day.date);
                    const isToday = idx === 0;
                    const dayString = isToday 
                        ? 'Today' 
                        : dateObj.toLocaleDateString(undefined, { weekday: 'long' });

                    // Convert Celsius values for text display
                    const displayMin = unit === 'F' ? Math.round((day.minTemp * 9) / 5 + 32) : Math.round(day.minTemp);
                    const displayMax = unit === 'F' ? Math.round((day.maxTemp * 9) / 5 + 32) : Math.round(day.maxTemp);

                    // Math for progress bar layout relative to the overall week range
                    let leftPercent = 0;
                    let widthPercent = 100;
                    if (totalWeekSpan > 0) {
                        leftPercent = ((day.minTemp - weekMin) / totalWeekSpan) * 100;
                        widthPercent = ((day.maxTemp - day.minTemp) / totalWeekSpan) * 100;
                    }

                    return (
                        <div 
                            key={idx} 
                            className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-300 gap-4"
                        >
                            {/* Day Title */}
                            <span className="text-white/90 font-semibold text-sm sm:text-base w-24 flex-shrink-0">
                                {dayString}
                            </span>
                            
                            {/* Condition Icon & Label */}
                            <div className="flex items-center gap-2 flex-1 min-w-0">
                                <img 
                                    src={day.icon} 
                                    alt={day.conditionText} 
                                    className="w-9 h-9 object-contain filter drop-shadow-sm flex-shrink-0" 
                                    loading="lazy"
                                />
                                <span className="text-white/60 text-xs sm:text-sm truncate hidden md:inline">
                                    {day.conditionText}
                                </span>
                            </div>

                            {/* Apple Weather Style Temp Range Progress Bar */}
                            <div className="hidden sm:flex items-center gap-3 w-44 md:w-60 flex-shrink-0">
                                <span className="text-white/50 text-xs sm:text-sm font-semibold w-10 text-right">
                                    {displayMin}°
                                </span>
                                
                                <div className="temp-bar-bg flex-1">
                                    <div 
                                        className="temp-bar-fill"
                                        style={{ 
                                            left: `${leftPercent}%`, 
                                            width: `${widthPercent}%` 
                                        }}
                                    />
                                </div>

                                <span className="text-white font-bold text-xs sm:text-sm w-10 text-left">
                                    {displayMax}°
                                </span>
                            </div>

                            {/* Mobile fallback (text only range) */}
                            <div className="flex sm:hidden items-center gap-2.5 flex-shrink-0">
                                <span className="text-white/50 text-sm font-semibold">
                                    {displayMin}°
                                </span>
                                <span className="text-white/20">|</span>
                                <span className="text-white font-bold text-sm">
                                    {displayMax}°
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
