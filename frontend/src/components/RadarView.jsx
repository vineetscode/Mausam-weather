import React from 'react';
import { Map } from 'lucide-react';

export default function RadarView({ lat, lon }) {
    if (!lat || !lon) return null;

    const windyUrl = `https://embed.windy.com/embed2.html?lat=${lat}&lon=${lon}&zoom=5&level=surface&overlay=radar&menu=&message=&marker=&calendar=&pressure=&type=map&location=coordinates&detail=&detailLat=${lat}&detailLon=${lon}&metricWind=default&metricTemp=default&radarRange=-1`;

    return (
        <div className="glass-card flex flex-col h-full min-h-[380px] relative overflow-hidden group">
            {/* Header info */}
            <div className="flex items-center gap-2.5 mb-4 z-10">
                <Map size={20} className="text-sky-300 animate-[pulse_3s_infinite]" />
                <h3 className="text-lg font-semibold text-white/90 tracking-wide">Live Radar Map</h3>
            </div>
            
            {/* Map wrapper */}
            <div className="flex-1 w-full rounded-2xl overflow-hidden border border-white/10 shadow-inner bg-slate-950/40 relative z-10">
                <iframe 
                    title="Live Weather Radar"
                    width="100%" 
                    height="100%" 
                    src={windyUrl} 
                    frameBorder="0"
                    className="w-full h-full min-h-[300px] opacity-90 hover:opacity-100 transition-opacity duration-300"
                />
            </div>
        </div>
    );
}
