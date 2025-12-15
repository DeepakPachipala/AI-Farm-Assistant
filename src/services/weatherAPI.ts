import { config, hasWeatherKey } from '../config';
import type { WeatherSnapshot } from '../types';

const SIX_HOURS_MS = 6 * 60 * 60 * 1000;
const FORECAST_DAYS = 7;

export async function fetchWeather(location: string): Promise<WeatherSnapshot> {
  if (!hasWeatherKey) return fetchWeatherMock(location);

  const apiKey = config.weatherApiKey!;
  // Using OpenWeather 5-day/3-hour forecast; approximating to 7 entries (once per day).
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(location)}&appid=${apiKey}&units=metric`;
  const res = await fetch(url);
  if (!res.ok) {
    console.warn('Weather API fallback to mock, status:', res.status);
    return fetchWeatherMock(location);
  }

  const data = await res.json();
  const list = Array.isArray(data?.list) ? data.list : [];
  const byDay = list
    .filter((_: unknown, idx: number) => idx % 8 === 0) // roughly one per day (8 * 3h = 24h)
    .slice(0, FORECAST_DAYS);

  const now = Date.now();
  const first = list[0];
  const snapshot: WeatherSnapshot = {
    location: data?.city?.name || location,
    updatedAt: now,
    temperatureC: first?.main?.temp ?? 0,
    humidity: first?.main?.humidity ?? 0,
    windSpeedKph: (first?.wind?.speed ?? 0) * 3.6,
    uvIndex: 0, // OpenWeather free tier lacks UV; keep placeholder
    precipitationMm: first?.rain?.['3h'] ?? 0,
    alerts: [],
    forecast: byDay.map((item: any) => ({
      date: item?.dt_txt?.slice(0, 10) ?? '',
      temperatureC: item?.main?.temp ?? 0,
      precipitationMm: item?.rain?.['3h'] ?? 0,
      condition: item?.weather?.[0]?.main ?? 'N/A',
    })),
  };

  return snapshot;
}

export async function fetchWeatherMock(location: string): Promise<WeatherSnapshot> {
  const now = Date.now();
  return {
    location,
    updatedAt: now,
    temperatureC: 26,
    humidity: 62,
    windSpeedKph: 8,
    uvIndex: 7,
    precipitationMm: 0,
    alerts: ['Heat advisory tomorrow afternoon'],
    forecast: Array.from({ length: FORECAST_DAYS }).map((_, idx) => ({
      date: new Date(now + idx * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
      temperatureC: 24 + idx,
      precipitationMm: idx % 2 === 0 ? 0 : 2,
      condition: idx === 1 ? 'Light rain' : 'Sunny',
    })),
  };
}

export function isWeatherFresh(snapshot?: WeatherSnapshot) {
  if (!snapshot) return false;
  return Date.now() - snapshot.updatedAt < SIX_HOURS_MS;
}

