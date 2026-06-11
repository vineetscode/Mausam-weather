import React from 'react';
import { AlertTriangle, Info } from 'lucide-react';

export default function Alerts({ alert }) {
    if (!alert) return null;

    const isHigh = alert.severity === 'high';

    return (
        <div className={`glass-card severity-${alert.severity} transition-all duration-300 animate-pulse`}>
            <div className="flex items-center gap-3 mb-3">
                {isHigh ? (
                    <AlertTriangle size={24} className="text-red-400 flex-shrink-0 animate-[bounce_2s_infinite]" />
                ) : (
                    <Info size={24} className="text-amber-400 flex-shrink-0 animate-pulse" />
                )}
                <h3 className="text-base sm:text-lg font-bold tracking-wide">
                    {alert.title}
                </h3>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed font-medium opacity-90">
                {alert.msg}
            </p>
        </div>
    );
}
