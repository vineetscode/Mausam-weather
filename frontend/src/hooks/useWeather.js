import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

export function useWeather() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchWeather = async (query) => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(`/api/weather?q=${encodeURIComponent(query)}`);
            setData(response.data);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to fetch weather data');
        } finally {
            setLoading(false);
        }
    };

    const fetchByLocation = useCallback(() => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser');
            return;
        }

        setLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                fetchWeather(`${latitude},${longitude}`);
            },
            (err) => {
                setError('Location permission denied. Please search for a city manually.');
                setLoading(false);
            }
        );
    }, []);

    // Fetch by location initially
    useEffect(() => {
        fetchByLocation();
    }, [fetchByLocation]);

    return { data, loading, error, fetchWeather, fetchByLocation };
}
