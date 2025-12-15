import { useEffect, useState } from 'react';
import { CloudSun, RefreshCw } from 'lucide-react';
import { fetchWeather, isWeatherFresh } from '../services/weatherAPI';
import type { WeatherSnapshot } from '../types';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Badge } from './ui/Badge';

export function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherSnapshot | null>(null);
  const [loading, setLoading] = useState(false);

  const loadWeather = async () => {
    if (isWeatherFresh(weather ?? undefined)) return;
    setLoading(true);
    try {
      const snapshot = await fetchWeather(weather?.location ?? 'Farm');
      setWeather(snapshot);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeather();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <CloudSun className="h-5 w-5 text-primary" />
            Weather & Smart Suggestions
          </CardTitle>
          <Badge tone="warning">Mocked API</Badge>
        </div>
        <p className="text-sm text-gray-600">Updates every 6 hours; cached for offline resilience.</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="text-3xl font-bold text-text">{weather?.temperatureC ?? '--'}°C</div>
          <div className="text-sm text-gray-700">
            <div>Humidity: {weather?.humidity ?? '--'}%</div>
            <div>Wind: {weather?.windSpeedKph ?? '--'} kph</div>
            <div>UV: {weather?.uvIndex ?? '--'}</div>
          </div>
          <Button variant="outline" onClick={loadWeather} loading={loading} className="ml-auto inline-flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-700">
          <p className="font-semibold text-text">AI weather-aware tips</p>
          <ul className="mt-2 list-disc pl-4">
            <li>Water early morning to reduce evaporation loss.</li>
            <li>Delay pesticide if rain expected in next 24h.</li>
            <li>Provide shade for seedlings during high UV hours.</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-text">7-day forecast</p>
          <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-gray-700 md:grid-cols-3">
            {weather?.forecast.map((day) => (
              <div key={day.date} className="rounded-lg border border-gray-200 bg-surface p-2">
                <div className="font-semibold text-text">{day.date}</div>
                <div>{day.condition}</div>
                <div>{day.temperatureC}°C · {day.precipitationMm}mm</div>
              </div>
            )) || <p className="text-gray-600">Forecast not loaded.</p>}
          </div>
        </div>

        {weather?.alerts?.length ? (
          <div className="space-y-2">
            <p className="text-sm font-semibold text-text">Alerts</p>
            {weather.alerts.map((a) => (
              <Badge key={a} tone="danger" className="w-full justify-between">
                {a}
              </Badge>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-600">No active alerts.</p>
        )}
      </CardContent>
    </Card>
  );
}

