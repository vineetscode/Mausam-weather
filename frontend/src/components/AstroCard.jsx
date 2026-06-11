import React from 'react';
import { Sunrise, Sunset, Moon } from 'lucide-react';

export default function AstroCard({ astro, localtime }) {
    if (!astro || !astro.sunrise) return null;

    // Helper to parse weather api time strings (e.g. "05:12 AM" or "06:45 PM")
    const parseTime = (timeStr, baseDateStr) => {
        if (!timeStr || !baseDateStr) return null;
        
        // Match hours, minutes, and meridian
        const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
        if (!match) return null;
        
        let [_, hours, minutes, ampm] = match;
        hours = parseInt(hours, 10);
        minutes = parseInt(minutes, 10);
        
        if (ampm.toUpperCase() === 'PM' && hours < 12) hours += 12;
        if (ampm.toUpperCase() === 'AM' && hours === 12) hours = 0;
        
        // Parse date portion from "YYYY-MM-DD HH:MM"
        const datePart = baseDateStr.split(' ')[0];
        const [year, month, day] = datePart.split('-').map(num => parseInt(num, 10));
        
        return new Date(year, month - 1, day, hours, minutes, 0, 0);
    };

    // Current time parsed from query location's local time
    const parseCurrentTime = (timeStr) => {
        if (!timeStr) return new Date();
        const parts = timeStr.split(/[- :]/);
        if (parts.length >= 5) {
            return new Date(parts[0], parts[1] - 1, parts[2], parts[3], parts[4]);
        }
        return new Date();
    };

    const sunriseDate = parseTime(astro.sunrise, localtime);
    const sunsetDate = parseTime(astro.sunset, localtime);
    const currentDate = parseCurrentTime(localtime);

    let pct = 0;
    let isDay = false;
    
    if (sunriseDate && sunsetDate && currentDate) {
        if (currentDate >= sunriseDate && currentDate <= sunsetDate) {
            isDay = true;
            const totalDay = sunsetDate - sunriseDate;
            const currentDay = currentDate - sunriseDate;
            pct = Math.max(0, Math.min(100, (currentDay / totalDay) * 100));
        } else if (currentDate > sunsetDate) {
            pct = 100;
        } else {
            pct = 0;
        }
    }

    // Solar arc position mathematics (R=72, centered at cx=100, cy=90)
    // Angle alpha goes from PI (left, sunrise) to 0 (right, sunset)
    const alpha = Math.PI - (pct / 100) * Math.PI;
    const sunX = 100 + 72 * Math.cos(alpha);
    const sunY = 90 - 72 * Math.sin(alpha);

    return (
        <div className="glass-card flex flex-col justify-between h-full">
            <h3 className="text-lg font-semibold text-white/90 tracking-wide mb-3 flex items-center gap-2">
                Solar Position
            </h3>
            
            {/* Visual Solar Path Arc */}
            <div className="relative w-full flex justify-center items-center py-4 my-auto">
                <svg className="w-full max-w-[240px] aspect-[2/1] overflow-visible" viewBox="0 0 200 100" fill="none">
                    {/* Horizon line */}
                    <line x1="10" y1="90" x2="190" y2="90" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1.5" strokeDasharray="3 3" />
                    
                    {/* Solar path arc */}
                    <path 
                        d="M 28 90 A 72 72 0 0 1 172 90" 
                        stroke="rgba(255, 255, 255, 0.1)" 
                        strokeWidth="2.5" 
                        strokeDasharray="4 4" 
                    />
                    
                    {/* Filled/elapsed day path */}
                    {isDay && (
                        <path 
                            d={`M 28 90 A 72 72 0 0 1 ${sunX} ${sunY}`} 
                            stroke="url(#solarGoldGrad)" 
                            strokeWidth="2.5" 
                            strokeLinecap="round"
                        />
                    )}

                    {/* Sun node (if daytime) */}
                    {isDay ? (
                        <g transform={`translate(${sunX}, ${sunY})`}>
                            <circle r="6" fill="#fbbf24" className="animate-pulse" />
                            <circle r="9" stroke="#fbbf24" strokeWidth="1" strokeOpacity="0.5" className="animate-[ping_2s_linear_infinite]" />
                        </g>
                    ) : (
                        /* Moon node at center bottom indicating night */
                        <g transform="translate(100, 90)">
                            <circle r="8" fill="#38bdf8" opacity="0.15" />
                            <path d="M-3 -4 A 4 4 0 0 0 2 2 A 3 3 0 0 1 -3 -4" fill="#e0f2fe" />
                        </g>
                    )}

                    <defs>
                        <linearGradient id="solarGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3} />
                            <stop offset="100%" stopColor="#fbbf24" stopOpacity={0.8} />
                        </linearGradient>
                    </defs>
                </svg>
                
                {/* Night overlay indicator */}
                {!isDay && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none mt-4">
                        <span className="text-xs font-semibold tracking-wider text-sky-200/50 uppercase bg-slate-900/60 border border-white/5 px-3 py-1 rounded-full flex items-center gap-1.5">
                            <Moon size={12} className="animate-pulse" /> Night Cycle
                        </span>
                    </div>
                )}
            </div>

            {/* Timings row */}
            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 mt-2">
                <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
                        <Sunrise size={18} className="text-amber-400" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase tracking-wider text-white/40 font-medium">Sunrise</span>
                        <span className="text-sm font-semibold text-white/90">{astro.sunrise}</span>
                    </div>
                </div>
                <div className="flex items-center gap-2.5 justify-end">
                    <div className="flex flex-col text-right">
                        <span className="text-[10px] uppercase tracking-wider text-white/40 font-medium">Sunset</span>
                        <span className="text-sm font-semibold text-white/90">{astro.sunset}</span>
                    </div>
                    <div className="p-2 rounded-xl bg-orange-500/10 border border-orange-500/20">
                        <Sunset size={18} className="text-orange-400" />
                    </div>
                </div>
            </div>
        </div>
    );
}
