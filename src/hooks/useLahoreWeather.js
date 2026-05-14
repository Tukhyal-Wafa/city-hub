import { useState, useEffect } from 'react';

// Open-Meteo — completely free, no API key
// Lahore coordinates: 31.5497, 74.3436
const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast' +
  '?latitude=31.5497&longitude=74.3436' +
  '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m' +
  '&hourly=uv_index' +
  '&timezone=Asia%2FKarachi' +
  '&forecast_days=1';

// WMO weather code → label + emoji
function decodeWeather(code) {
  if (code === 0)              return { label: 'Clear Sky',       emoji: '☀️' };
  if (code <= 2)               return { label: 'Partly Cloudy',   emoji: '⛅' };
  if (code === 3)              return { label: 'Overcast',        emoji: '☁️' };
  if (code <= 49)              return { label: 'Foggy',           emoji: '🌫️' };
  if (code <= 59)              return { label: 'Drizzle',         emoji: '🌦️' };
  if (code <= 69)              return { label: 'Rain',            emoji: '🌧️' };
  if (code <= 79)              return { label: 'Snow',            emoji: '❄️' };
  if (code <= 84)              return { label: 'Rain Showers',    emoji: '🌦️' };
  if (code <= 94)              return { label: 'Thunderstorm',    emoji: '⛈️' };
  return                              { label: 'Stormy',          emoji: '🌩️' };
}

// AQI from Open-Meteo air quality (European AQI)
const AQI_URL =
  'https://air-quality-api.open-meteo.com/v1/air-quality' +
  '?latitude=31.5497&longitude=74.3436' +
  '&current=pm10,pm2_5,european_aqi' +
  '&timezone=Asia%2FKarachi';

function aqiLabel(aqi) {
  if (aqi <= 20)  return { label: 'Good',      color: '#22c55e' };
  if (aqi <= 40)  return { label: 'Fair',      color: '#84cc16' };
  if (aqi <= 60)  return { label: 'Moderate',  color: '#D4AF37' };
  if (aqi <= 80)  return { label: 'Poor',      color: '#D4AF37' };
  if (aqi <= 100) return { label: 'Very Poor', color: '#ef4444' };
  return                 { label: 'Hazardous', color: '#7c3aed' };
}

export default function useLahoreWeather() {
  const [weather, setWeather] = useState(null);
  const [aqi, setAqi]         = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchAll() {
      try {
        const [wRes, aRes] = await Promise.all([
          fetch(WEATHER_URL),
          fetch(AQI_URL),
        ]);
        const wData = await wRes.json();
        const aData = await aRes.json();

        if (cancelled) return;

        const c = wData.current;
        const decoded = decodeWeather(c.weather_code);

        setWeather({
          temp:       Math.round(c.temperature_2m),
          feelsLike:  Math.round(c.apparent_temperature),
          humidity:   c.relative_humidity_2m,
          wind:       Math.round(c.wind_speed_10m),
          label:      decoded.label,
          emoji:      decoded.emoji,
          updatedAt:  new Date().toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' }),
        });

        const aqiVal = Math.round(aData.current?.european_aqi ?? 0);
        const aqiInfo = aqiLabel(aqiVal);
        setAqi({
          value: aqiVal,
          label: aqiInfo.label,
          color: aqiInfo.color,
          pm25:  Math.round(aData.current?.pm2_5 ?? 0),
          pm10:  Math.round(aData.current?.pm10  ?? 0),
        });
      } catch (err) {
        // Fallback values if API fails
        if (!cancelled) {
          setWeather({ temp: '--', feelsLike: '--', humidity: '--', wind: '--', label: 'Lahore', emoji: '🌤️', updatedAt: '--' });
          setAqi({ value: '--', label: 'N/A', color: '#A0A0B0', pm25: '--', pm10: '--' });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchAll();
    // Refresh every 10 minutes
    const interval = setInterval(fetchAll, 10 * 60 * 1000);
    return () => { cancelled = true; clearInterval(interval); };
  }, []);

  return { weather, aqi, loading };
}
