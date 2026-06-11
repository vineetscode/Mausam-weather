import React from 'react';
import { ShieldAlert } from 'lucide-react';

export default function SurvivalTips({ tips }) {
    if (!tips || !tips.length) return null;

    return (
        <div className="glass-card h-full flex flex-col justify-between">
            <div>
                <div className="flex items-center gap-2.5 mb-4">
                    <ShieldAlert size={20} className="text-emerald-400 animate-pulse" />
                    <h3 className="text-lg font-semibold text-white/90 tracking-wide">Actionable Advice</h3>
                </div>
                
                <ul className="text-white/80 leading-relaxed text-sm space-y-3">
                    {tips.map((tip, idx) => (
                        <li 
                            key={idx} 
                            className="flex items-start gap-3 bg-white/5 border border-white/5 rounded-xl p-3 hover:bg-white/10 transition-colors duration-300"
                        >
                            <span className="flex-shrink-0 w-2 h-2 rounded-full bg-emerald-400 mt-1.5 shadow-[0_0_6px_rgba(52,211,153,0.6)]" />
                            <span className="font-medium text-xs sm:text-sm">{tip}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
