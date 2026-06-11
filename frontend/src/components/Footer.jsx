import React from 'react';

export default function Footer() {
    return (
        <footer className="mt-12 text-center text-white/40 text-xs sm:text-sm py-4 border-t border-white/5">
            <p>Powered by <a href="https://www.weatherapi.com/" title="Free Weather API" target="_blank" rel="noreferrer" className="hover:text-white transition-colors underline underline-offset-4 decoration-white/20">WeatherAPI.com</a></p>
            <p className="mt-1.5">© {new Date().getFullYear()} Mausam. All rights reserved by Vineet Singh.</p>
        </footer>
    );
}
