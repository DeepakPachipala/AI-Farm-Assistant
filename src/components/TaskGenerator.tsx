import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ClipboardList, Loader2, CheckCircle2 } from 'lucide-react';
import { generateTasks } from '../services/anthropicAPI';
import { load, save } from '../services/localStorage';
import type { TaskItem } from '../types';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Badge } from './ui/Badge';

const formSchema = z.object({
  farmSize: z.string().min(1, 'Required'),
  crops: z.string().min(1, 'Required'),
  stage: z.string(),
  season: z.string(),
  location: z.string().min(1, 'Required'),
});

type FormValues = z.infer<typeof formSchema>;
const STORAGE_KEY = 'tasks:v1';

export function TaskGenerator() {
  const [tasks, setTasks] = useState<TaskItem[]>(() => load(STORAGE_KEY, []));
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      farmSize: '2 acres',
      crops: 'Tomatoes, Corn',
      stage: 'vegetative',
      season: 'summer',
      location: 'Your farm',
    },
  });

  useEffect(() => {
    save(STORAGE_KEY, tasks);
  }, [tasks]);

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    try {
      const prompt = JSON.stringify(values);
      const generated = await generateTasks(prompt);
      setTasks(generated);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-primary" />
            AI Task Generator
          </CardTitle>
          <Badge tone="warning">Mocked API</Badge>
        </div>
        <p className="text-sm text-gray-600">Fill quick details and get prioritized tasks.</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div>
            <label className="text-sm font-semibold text-text">Farm size</label>
            <Input placeholder="e.g., 2 acres" {...register('farmSize')} />
            {errors.farmSize && <p className="text-xs text-red-600">{errors.farmSize.message}</p>}
          </div>
          <div>
            <label className="text-sm font-semibold text-text">Crops</label>
            <Input placeholder="Tomatoes, Corn" {...register('crops')} />
            {errors.crops && <p className="text-xs text-red-600">{errors.crops.message}</p>}
          </div>
          <div>
            <label className="text-sm font-semibold text-text">Growth stage</label>
            <Select {...register('stage')}>
              <option value="seedling">Seedling</option>
              <option value="vegetative">Vegetative</option>
              <option value="flowering">Flowering</option>
              <option value="fruiting">Fruiting</option>
            </Select>
          </div>
          <div>
            <label className="text-sm font-semibold text-text">Season</label>
            <Select {...register('season')}>
              <option value="spring">Spring</option>
              <option value="summer">Summer</option>
              <option value="fall">Fall</option>
              <option value="winter">Winter</option>
            </Select>
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-text">Location</label>
            <Input placeholder="City, Country" {...register('location')} />
            {errors.location && <p className="text-xs text-red-600">{errors.location.message}</p>}
          </div>
          <div className="md:col-span-2 flex gap-3">
            <Button type="submit" loading={loading}>
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating...
                </span>
              ) : (
                'Generate tasks'
              )}
            </Button>
            <Button type="button" variant="outline" onClick={() => setTasks([])}>
              Clear tasks
            </Button>
          </div>
        </form>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm font-semibold text-text">
            <span>Today&apos;s tasks</span>
            <span className="text-xs text-gray-600">Tap to mark complete</span>
          </div>
          <div className="space-y-2">
            {tasks.length === 0 && <p className="text-sm text-gray-600">No tasks yet. Generate to begin.</p>}
            {tasks.map((task) => (
              <button
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition ${
                  task.completed ? 'border-green-200 bg-green-50 line-through' : 'border-gray-200 bg-white'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-text">{task.title}</span>
                    <Badge tone={task.priority === 'high' ? 'danger' : task.priority === 'medium' ? 'warning' : 'info'}>
                      {task.priority}
                    </Badge>
                  </div>
                  <div className="flex gap-3 text-xs text-gray-600">
                    {task.durationMinutes && <span>~{task.durationMinutes} min</span>}
                    {task.category && <span>{task.category}</span>}
                  </div>
                </div>
                <CheckCircle2
                  className={`h-5 w-5 ${task.completed ? 'text-green-600' : 'text-gray-400'}`}
                  aria-hidden
                />
              </button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

