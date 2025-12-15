import { Sparkles, Sun, Moon, X } from 'lucide-react';
import { PhotoAnalysis } from './components/PhotoAnalysis';
import { TaskGenerator } from './components/TaskGenerator';
import { WeatherWidget } from './components/WeatherWidget';
import { CropTracker } from './components/CropTracker';
import { TimelineGenerator } from './components/TimelineGenerator';
import { Card, CardContent } from './components/ui/Card';
import { useState } from 'react';

function App() {
  const [showRoadmap, setShowRoadmap] = useState(false);
  const [dark, setDark] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
  };

  return (
    <div className="min-h-screen bg-surface text-text">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-primary/10 px-2 py-1 text-sm font-semibold text-primary">AI Farm Assistant</span>
            <span className="text-xs text-gray-500">MVP · React + Vite + Tailwind</span>
          </div>
          <div className="flex items-center gap-3 text-sm font-semibold text-text">
            <button
              className="rounded-lg border border-gray-200 px-3 py-1 hover:border-gray-300"
              onClick={toggleTheme}
            >
              <span className="inline-flex items-center gap-2">
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {dark ? 'Light' : 'Dark'}
              </span>
            </button>
            <button
              className="rounded-lg border border-gray-200 px-3 py-1 hover:border-gray-300"
              onClick={() => setShowRoadmap(true)}
            >
              Roadmap
            </button>
            <button
              className="rounded-lg bg-primary px-3 py-1 text-white shadow-sm hover:bg-green-500"
              onClick={() => scrollTo('photo')}
            >
              Get started
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="bg-surface border-b border-gray-200">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
                <Sparkles className="h-4 w-4" />
                AI Farm Assistant · MVP
              </div>
              <h1 className="text-3xl font-bold text-text md:text-4xl">
                Smarter decisions for every field, powered by AI.
              </h1>
              <p className="max-w-2xl text-gray-700">
                Upload crop photos, generate daily plans, and get weather-aware advice—built to keep farmers
                informed, efficient, and ahead of pests or disease.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => scrollTo('photo')}
                  className="rounded-lg bg-primary px-4 py-2 font-semibold text-white shadow-sm hover:bg-green-500"
                >
                  Upload farm photo
                </button>
                <button
                  onClick={() => scrollTo('tasks')}
                  className="rounded-lg border border-gray-200 px-4 py-2 font-semibold text-text hover:border-gray-300"
                >
                  Generate today&apos;s tasks
                </button>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <span>• AI photo diagnostics</span>
                <span>• Weather-based recommendations</span>
                <span>• Offline-friendly storage</span>
              </div>
            </div>
            <div className="flex w-full max-w-sm flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="rounded-lg bg-gradient-to-br from-green-100 via-white to-blue-100 p-4">
                <p className="text-sm font-semibold text-text">Today&apos;s Snapshot</p>
                <div className="mt-3 grid grid-cols-2 gap-3 text-sm text-gray-700">
                  <div className="rounded-lg bg-white/70 p-3">
                    <p className="text-xs text-gray-500">Weather</p>
                    <p className="font-semibold text-text">26°C · Light breeze</p>
                    <p className="text-xs text-green-600">Good for irrigation</p>
                  </div>
                  <div className="rounded-lg bg-white/70 p-3">
                    <p className="text-xs text-gray-500">Crops</p>
                    <p className="font-semibold text-text">Tomatoes, Corn</p>
                    <p className="text-xs text-amber-600">Watch for leaf spots</p>
                  </div>
                </div>
                <div className="mt-3 rounded-lg bg-white/80 p-3 text-xs text-gray-700">
                  • AI suggests morning irrigation before noon heat<br />
                  • Delay pesticide if rain expected in 24h<br />
                  • Inspect lower leaves for early blight
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl space-y-6 px-6 py-10">
          <div className="grid gap-6 lg:grid-cols-2">
            <div id="photo">
              <PhotoAnalysis />
            </div>
            <div id="tasks">
              <TaskGenerator />
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <WeatherWidget />
            <TimelineGenerator />
          </div>
          <CropTracker />
          <Card>
            <CardContent>
              <p className="text-sm font-semibold text-text">Week-by-week plan</p>
              <ul className="mt-2 grid list-disc gap-2 pl-5 text-sm text-gray-700 md:grid-cols-3">
                <li>
                  <span className="font-semibold text-text">Week 1:</span> Foundation, UI kit, service stubs, state.
                </li>
                <li>
                  <span className="font-semibold text-text">Week 2:</span> Photo analysis UI, task generator, weather widget, offline/cache.
                </li>
                <li>
                  <span className="font-semibold text-text">Week 3:</span> Crop tracker with charts, timeline, responsive polish, demo data.
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-sm text-gray-600 md:flex-row md:items-center md:justify-between">
          <div>Built with React, TypeScript, Tailwind, Recharts, and Claude API (stubbed).</div>
          <div className="flex gap-4">
            <span>Phase 1: MVP</span>
            <span>Phase 2: Enhancements</span>
            <span>Phase 3: Scale</span>
          </div>
        </div>
      </footer>
      {showRoadmap && <RoadmapModal onClose={() => setShowRoadmap(false)} />}
    </div>
  );
}

export default App;

function RoadmapModal({ onClose }: { onClose: () => void }) {
  const items = [
    { title: 'Week 1', desc: 'UI shell, Tailwind theme, service stubs, state store' },
    { title: 'Week 2', desc: 'Photo analysis, task generator, weather widget, offline cache' },
    { title: 'Week 3', desc: 'Crop tracker + charts, timeline, responsive polish, demo data' },
    { title: 'Phase 2', desc: 'Auth, database, exports, richer crop DB' },
    { title: 'Phase 3', desc: 'Mobile, multi-farm, marketplace, community' },
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white shadow-lg">
        <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">Coming soon</span>
            <span className="text-sm font-semibold text-text">Roadmap</span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-gray-500 hover:bg-gray-100 hover:text-text"
            aria-label="Close roadmap"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-3 px-4 py-4">
          {items.map((item) => (
            <div key={item.title} className="rounded-lg border border-gray-200 bg-surface p-3">
              <p className="text-sm font-semibold text-text">{item.title}</p>
              <p className="text-sm text-gray-700">{item.desc}</p>
            </div>
          ))}
          <p className="text-xs text-gray-500">Share feedback to influence priorities.</p>
        </div>
      </div>
    </div>
  );
}

