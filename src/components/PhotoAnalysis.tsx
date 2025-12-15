import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Camera, Loader2 } from 'lucide-react';
import { analyzePhoto, analyzePhotoMock } from '../services/anthropicAPI';
import type { PhotoAnalysisResult } from '../types';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Badge } from './ui/Badge';

const MAX_SIZE = 10 * 1024 * 1024; // 10MB

export function PhotoAnalysis() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PhotoAnalysisResult | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;
    if (file.size > MAX_SIZE) {
      setError('File is too large. Please upload an image under 10MB.');
      return;
    }
    setError(null);
    setFile(file);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpeg', '.jpg'],
      'image/png': ['.png'],
      'image/heic': ['.heic'],
    },
    multiple: false,
    maxSize: MAX_SIZE,
  });

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please add an image to analyze.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      let base64 = '';
      try {
        base64 = await fileToBase64(file);
      } catch (readErr) {
        console.error(readErr);
        setError('Could not read the image file.');
        setLoading(false);
        return;
      }

      const analysis = await analyzePhoto(base64).catch((err) => {
        console.warn('Falling back to mock analysis', err);
        return analyzePhotoMock();
      });
      setResult(analysis);
    } catch (err) {
      console.error(err);
      setError('Something went wrong while analyzing the photo.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setFile(null);
    setError(null);
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5 text-primary" />
            AI-Powered Photo Analysis
          </CardTitle>
          <Badge tone="warning">Mocked API</Badge>
        </div>
        <p className="text-sm text-gray-600">Upload JPG/PNG/HEIC up to 10MB.</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          {...getRootProps()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition hover:border-primary/60 ${isDragActive ? 'border-primary bg-primary/5' : 'border-gray-300 bg-surface'}`}
        >
          <input {...getInputProps()} />
          <Camera className="mb-3 h-10 w-10 text-primary" />
          <p className="text-sm font-semibold text-text">
            {isDragActive ? 'Drop the image here...' : 'Drag & drop or click to select a crop photo'}
          </p>
          <p className="text-xs text-gray-600">Supported: JPG, PNG, HEIC · Max 10MB</p>
          {file && <p className="mt-2 text-sm text-primary">Selected: {file.name}</p>}
        </div>

        <div className="flex gap-3">
          <Button onClick={handleAnalyze} loading={loading}>
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing...
              </span>
            ) : (
              'Analyze photo'
            )}
          </Button>
          <Button variant="outline" onClick={reset}>
            Reset
          </Button>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        {result && (
          <div className="space-y-3 rounded-lg border border-gray-200 bg-white p-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={result.severity === 'high' || result.severity === 'critical' ? 'danger' : 'success'}>
                {result.status.toUpperCase()} · {(result.confidence * 100).toFixed(0)}% confidence
              </Badge>
              <Badge tone="warning">Severity: {result.severity}</Badge>
            </div>
            <div>
              <p className="text-sm font-semibold text-text">Detected issues</p>
              <ul className="list-disc pl-4 text-sm text-gray-700">
                {result.detectedIssues.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-text">Recommended actions</p>
              <ul className="list-disc pl-4 text-sm text-gray-700">
                {result.recommendedActions.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
            {result.notes && <p className="text-sm text-gray-700">Notes: {result.notes}</p>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

