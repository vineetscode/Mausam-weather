import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

export default function LocalClock({ localtimeStr, theme }) {
    const [time, setTime] = useState(null);

    useEffect(() => {
        if (!localtimeStr) return;
        
        // Parse "YYYY-MM-DD HH:MM" into a Date object
        const parts = localtimeStr.split(/[- :]/);
        if (parts.length >= 5) {
            const initialDate = new Date(parts[0], parts[1] - 1, parts[2], parts[3], parts[4]);
            setTime(initialDate);

            // Tick the clock forward by 1 minute, every minute (60,000 ms)
            const interval = setInterval(() => {
                setTime(prevTime => new Date(prevTime.getTime() + 60000));
            }, 60000);

            return () => clearInterval(interval);
        }
    }, [localtimeStr]);

    if (!localtimeStr || !time) return null;

    const formattedTime = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const formattedDate = time.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' });

    return (
        <div className={`glass-card flex flex-col items-center justify-center p-6 border-white/10 relative overflow-hidden group`}>
            {/* Soft decorative background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-white/[0.02] border border-white/[0.05] pointer-events-none scale-95 group-hover:scale-110 transition-transform duration-700" />
            
            <div className="flex items-center gap-2 mb-2 text-white/50 z-10">
                <Clock size={16} className="text-sky-300 animate-[pulse_3s_infinite]" />
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider">Local Time</span>
            </div>
            
            <div className="text-4xl sm:text-5xl font-extrabold text-white tracking-wide mb-1 z-10 select-none drop-shadow-md">
                {formattedTime}
            </div>
            
            <div className="text-white/60 text-xs sm:text-sm font-medium z-10">
                {formattedDate}
            </div>
        </div>
    );
}
