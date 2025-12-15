import { useMemo, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { cropDatabase, cropList } from '../data/crops';
import type { TimelineStage } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Badge } from './ui/Badge';

function buildTimeline(startDate: string, stages: TimelineStage[]) {
  const start = new Date(startDate).getTime();
  return stages.map((stage) => ({
    ...stage,
    startDate: new Date(start + stage.startDay * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    endDate: new Date(start + stage.endDay * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  }));
}

export function TimelineGenerator() {
  const [crop, setCrop] = useState<string>('Tomatoes');
  const [plantingDate, setPlantingDate] = useState<string>(new Date().toISOString().slice(0, 10));

  const stages = useMemo(() => cropDatabase[crop]?.stages ?? [], [crop]);
  const timeline = useMemo(() => buildTimeline(plantingDate, stages), [plantingDate, stages]);

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-primary" />
            Seedling to Harvest Timeline
          </CardTitle>
          <Badge tone="info">20+ crops</Badge>
        </div>
        <p className="text-sm text-gray-600">Instant visual stages with adjustable start date.</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div>
            <label className="text-sm font-semibold text-text">Crop</label>
            <Select value={crop} onChange={(e) => setCrop(e.target.value)}>
              {cropList.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <label className="text-sm font-semibold text-text">Planting date</label>
            <Input type="date" value={plantingDate} onChange={(e) => setPlantingDate(e.target.value)} />
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-text">Timeline</p>
          <div className="space-y-2 rounded-lg border border-gray-200 bg-surface p-3 text-sm">
            {timeline.map((stage) => (
              <div key={stage.label} className="flex items-center gap-3">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: stage.color ?? '#22c55e' }}
                  aria-hidden
                />
                <div className="flex flex-1 flex-col">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-text">{stage.label}</span>
                    <span className="text-xs text-gray-600">
                      {stage.startDate} → {stage.endDate}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white">
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: `${Math.min(100, ((stage.endDay - stage.startDay) / 130) * 100)}%`,
                        backgroundColor: stage.color ?? '#22c55e',
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
            {timeline.length === 0 && <p className="text-gray-600">No timeline data for this crop.</p>}
          </div>
          {cropDatabase[crop]?.notes && (
            <div className="rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm text-blue-800">
              {cropDatabase[crop]?.notes}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

