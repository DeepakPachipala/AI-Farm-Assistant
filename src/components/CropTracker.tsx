import { useEffect, useMemo, useState } from 'react';
import { PlusCircle, BarChart3 } from 'lucide-react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { load, save } from '../services/localStorage';
import type { CropEntry, GrowthMetric } from '../types';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';

const STORAGE_KEY = 'crops:v1';

export function CropTracker() {
  const [crops, setCrops] = useState<CropEntry[]>(() => load(STORAGE_KEY, []));
  const [form, setForm] = useState({ name: 'Tomatoes', plantingDate: new Date().toISOString().slice(0, 10) });
  const [metric, setMetric] = useState({ cropId: '', heightCm: '', note: '' });

  useEffect(() => {
    save(STORAGE_KEY, crops);
  }, [crops]);

  const addCrop = () => {
    if (!form.name || !form.plantingDate) return;
    const entry: CropEntry = {
      id: crypto.randomUUID(),
      name: form.name,
      plantingDate: form.plantingDate,
      metrics: [],
    };
    setCrops((prev) => [...prev, entry]);
  };

  const addMetric = () => {
    if (!metric.cropId) return;
    const data: GrowthMetric = {
      date: new Date().toISOString().slice(0, 10),
      heightCm: metric.heightCm ? Number(metric.heightCm) : undefined,
      notes: metric.note || undefined,
    };
    setCrops((prev) =>
      prev.map((c) => (c.id === metric.cropId ? { ...c, metrics: [...c.metrics, data] } : c)),
    );
  };

  const selectedCrop = useMemo(() => crops.find((c) => c.id === metric.cropId) ?? crops[0], [crops, metric.cropId]);

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Crop Growth Tracker
          </CardTitle>
          <Badge tone="info">{crops.length} crops</Badge>
        </div>
        <p className="text-sm text-gray-600">Log measurements, notes, and view simple trend charts.</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-text">Add crop</p>
            <Input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Crop name"
            />
            <Input
              type="date"
              value={form.plantingDate}
              onChange={(e) => setForm((f) => ({ ...f, plantingDate: e.target.value }))}
            />
            <Button onClick={addCrop} className="inline-flex items-center gap-2">
              <PlusCircle className="h-4 w-4" />
              Add crop
            </Button>
          </div>
          <div className="space-y-2 md:col-span-2">
            <p className="text-sm font-semibold text-text">Add measurement</p>
            <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
              <select
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                value={metric.cropId}
                onChange={(e) => setMetric((m) => ({ ...m, cropId: e.target.value }))}
              >
                <option value="">Select crop</option>
                {crops.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <Input
                type="number"
                placeholder="Height (cm)"
                value={metric.heightCm}
                onChange={(e) => setMetric((m) => ({ ...m, heightCm: e.target.value }))}
              />
              <Input
                placeholder="Note (optional)"
                value={metric.note}
                onChange={(e) => setMetric((m) => ({ ...m, note: e.target.value }))}
              />
            </div>
            <Button variant="outline" onClick={addMetric}>
              Log metric
            </Button>
          </div>
        </div>

        <div className="space-y-2 rounded-lg border border-gray-200 bg-surface p-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-text">Crop list</p>
            <span className="text-xs text-gray-600">Tap to focus</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {crops.length === 0 && <p className="text-sm text-gray-600">No crops yet. Add one to begin.</p>}
            {crops.map((c) => (
              <button
                key={c.id}
                onClick={() => setMetric((m) => ({ ...m, cropId: c.id }))}
                className={`rounded-lg border px-3 py-2 text-sm transition ${
                  selectedCrop?.id === c.id ? 'border-primary bg-primary/10' : 'border-gray-200 bg-white'
                }`}
              >
                <div className="font-semibold text-text">{c.name}</div>
                <div className="text-xs text-gray-600">Planted {c.plantingDate}</div>
                <div className="text-xs text-gray-600">{c.metrics.length} measurements</div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-text">Growth trend</p>
            {selectedCrop && (
              <span className="text-xs text-gray-600">
                {selectedCrop.metrics.length} points · {selectedCrop.name}
              </span>
            )}
          </div>
          <div className="h-56 rounded-lg border border-gray-200 bg-white p-3">
            {selectedCrop && selectedCrop.metrics.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={selectedCrop.metrics}>
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="heightCm" stroke="#22c55e" strokeWidth={2} dot />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-gray-600">
                Add measurements to view chart.
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

