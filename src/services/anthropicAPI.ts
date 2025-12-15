import { config, hasAnthropicKey } from '../config';
import type { PhotoAnalysisResult, TaskItem, WeatherSnapshot } from '../types';

// NOTE: Frontend cannot safely call Anthropic directly without a proxy.
// These helpers first try real API calls if a key is present, otherwise fall back to mocks.

const MODEL = 'claude-3-5-sonnet-20241022';
const API_URL = 'https://api.anthropic.com/v1/messages';

async function anthropicRequest(body: Record<string, unknown>) {
  if (!hasAnthropicKey) throw new Error('No Anthropic key configured');
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': config.anthropicKey!,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Anthropic request failed: ${res.status}`);
  return res.json();
}

export async function analyzePhotoMock(): Promise<PhotoAnalysisResult> {
  return {
    status: 'stressed',
    confidence: 0.86,
    detectedIssues: ['Possible early blight on lower leaves', 'Mild nitrogen deficiency'],
    recommendedActions: [
      'Remove heavily spotted leaves to reduce spread',
      'Apply copper-based fungicide in 24-48h if no rain',
      'Add balanced NPK at reduced dose and re-check in 5 days',
    ],
    severity: 'medium',
    notes: 'Leaf edges show minor chlorosis; moisture levels appear adequate.',
  };
}

export async function generateTasksMock(): Promise<TaskItem[]> {
  return [
    {
      id: 'task-1',
      title: 'Irrigate tomatoes before noon heat',
      priority: 'high',
      durationMinutes: 25,
      category: 'watering',
      completed: false,
    },
    {
      id: 'task-2',
      title: 'Inspect corn lower leaves for blight',
      priority: 'medium',
      durationMinutes: 15,
      category: 'pest',
      completed: false,
    },
    {
      id: 'task-3',
      title: 'Spot-apply organic fungicide (if no rain forecast)',
      priority: 'medium',
      durationMinutes: 20,
      category: 'pest',
      completed: false,
    },
  ];
}

export async function interpretWeatherMock(weather: WeatherSnapshot) {
  return {
    suggestions: [
      'Delay pesticide for 12h if rain probability exceeds 50%.',
      'Irrigate early morning to reduce evaporation losses.',
      'Provide shade for seedlings during peak afternoon UV.',
    ],
    source: weather,
  };
}

// Example: text-only prompt for tasks (would require server-side proxy in production).
export async function generateTasks(prompt: string): Promise<TaskItem[]> {
  if (!hasAnthropicKey) return generateTasksMock();
  try {
    const response = await anthropicRequest({
      model: MODEL,
      max_tokens: 400,
      messages: [{ role: 'user', content: `Generate concise farm tasks:\n${prompt}\nReturn JSON array of {id,title,priority,durationMinutes,category}` }],
      temperature: 0.2,
    });
    const text = response?.content?.[0]?.text ?? '';
    const parsed = JSON.parse(text) as TaskItem[];
    return parsed;
  } catch (err) {
    console.warn('Task generation fallback to mock', err);
    return generateTasksMock();
  }
}

// Placeholder: real image analysis would require a backend proxy to avoid exposing the key.
export async function analyzePhoto(_base64Image: string): Promise<PhotoAnalysisResult> {
  if (!hasAnthropicKey) return analyzePhotoMock();
  return analyzePhotoMock();
}

