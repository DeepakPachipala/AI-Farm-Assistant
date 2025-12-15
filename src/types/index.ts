export type Severity = 'low' | 'medium' | 'high' | 'critical';

export interface PhotoAnalysisResult {
  status: 'healthy' | 'stressed' | 'diseased';
  confidence: number;
  detectedIssues: string[];
  recommendedActions: string[];
  severity: Severity;
  notes?: string;
}

export interface TaskItem {
  id: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  durationMinutes?: number;
  category?: 'watering' | 'fertilizing' | 'pest' | 'weeding' | 'harvest' | 'maintenance';
  completed: boolean;
}

export interface WeatherSnapshot {
  location: string;
  updatedAt: number;
  temperatureC: number;
  humidity: number;
  windSpeedKph: number;
  uvIndex: number;
  precipitationMm: number;
  alerts: string[];
  forecast: Array<{
    date: string;
    temperatureC: number;
    precipitationMm: number;
    condition: string;
  }>;
}

export interface GrowthMetric {
  date: string;
  heightCm?: number;
  healthStatus?: 'healthy' | 'stressed' | 'diseased';
  notes?: string;
}

export interface CropEntry {
  id: string;
  name: string;
  plantingDate: string;
  expectedHarvestDate?: string;
  area?: string;
  stage?: 'seedling' | 'vegetative' | 'flowering' | 'fruiting';
  metrics: GrowthMetric[];
}

export interface TimelineStage {
  label: string;
  startDay: number;
  endDay: number;
  color?: string;
  notes?: string;
}

