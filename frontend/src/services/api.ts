import { useTheme } from '../hooks/useTheme';

export interface ModelInfo {
  id: string;
  name: string;
  task: string;
  description: string;
}

export interface DatasetInfo {
  id: string;
  name: string;
  task: string;
  nSamples: number;
  nFeatures: number;
  description: string;
}

export interface TrainingRequest {
  model: string;
  dataset: string;
  parameters: Record<string, any>;
}

export interface TrainingResponse {
  metrics: Record<string, number>;
  plots: any[];
  predictions?: any[];
  trainingHistory?: any[];
}

export async function getModels(): Promise<ModelInfo[]> {
  const response = await fetch('/api/models');
  if (!response.ok) {
    throw new Error('Failed to fetch models');
  }
  return response.json();
}

export async function getDatasets(): Promise<DatasetInfo[]> {
  const response = await fetch('/api/datasets');
  if (!response.ok) {
    throw new Error('Failed to fetch datasets');
  }
  return response.json();
}

export async function trainModel(request: TrainingRequest): Promise<TrainingResponse> {
  const response = await fetch('/api/train', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || 'Training failed');
  }

  return response.json();
}

export async function getExplanation(modelId: string): Promise<any> {
  const response = await fetch('/api/explain', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ model: modelId }),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch explanation');
  }

  return response.json();
}

export async function generateDataset(type: string, nSamples: number = 200, noise: number = 0.1): Promise<any> {
  const response = await fetch('/api/generate-dataset', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ type, nSamples, noise }),
  });

  if (!response.ok) {
    throw new Error('Failed to generate dataset');
  }

  return response.json();
}

export async function checkHealth(): Promise<{ status: string }> {
  const response = await fetch('/api/health');
  if (!response.ok) {
    throw new Error('Health check failed');
  }
  return response.json();
}