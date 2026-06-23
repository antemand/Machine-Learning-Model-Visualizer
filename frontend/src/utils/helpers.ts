export function formatNumber(value: number, decimals: number = 2): string {
  return value.toFixed(decimals);
}

export function formatPercentage(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

export function truncateText(text: string, maxLength: number = 50): string {
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
}

export function capitalizeFirstLetter(text: string): string {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function getModelParameters(modelId: string): any[] {
  const commonParams = [
    { id: 'test_size', name: 'Test Size', type: 'number', min: 0.1, max: 0.5, step: 0.1, defaultValue: 0.2, description: 'Proportion of data for testing' },
    { id: 'random_state', name: 'Random State', type: 'number', min: 0, max: 1000, step: 1, defaultValue: 42, description: 'Random seed for reproducibility' },
  ];

  const modelSpecificParams: Record<string, any[]> = {
    'linear-regression': [
      { id: 'fit_intercept', name: 'Fit Intercept', type: 'boolean', defaultValue: true, description: 'Whether to calculate the intercept' },
    ],
    'logistic-regression': [
      { id: 'C', name: 'Regularization (C)', type: 'number', min: 0.01, max: 10, step: 0.1, defaultValue: 1.0, description: 'Inverse of regularization strength' },
      { id: 'penalty', name: 'Penalty', type: 'select', options: [{ value: 'l2', label: 'L2' }, { value: 'none', label: 'None' }], defaultValue: 'l2', description: 'Regularization type' },
    ],
    'decision-tree': [
      { id: 'max_depth', name: 'Max Depth', type: 'number', min: 1, max: 20, step: 1, defaultValue: 5, description: 'Maximum depth of the tree' },
      { id: 'min_samples_split', name: 'Min Samples Split', type: 'number', min: 2, max: 20, step: 1, defaultValue: 2, description: 'Minimum samples required to split a node' },
    ],
    'knn': [
      { id: 'n_neighbors', name: 'Number of Neighbors', type: 'number', min: 1, max: 20, step: 1, defaultValue: 5, description: 'Number of neighbors to use' },
      { id: 'weights', name: 'Weights', type: 'select', options: [{ value: 'uniform', label: 'Uniform' }, { value: 'distance', label: 'Distance' }], defaultValue: 'uniform', description: 'Weight function used in prediction' },
    ],
    'svm': [
      { id: 'C', name: 'Regularization (C)', type: 'number', min: 0.1, max: 100, step: 0.1, defaultValue: 1.0, description: 'Regularization parameter' },
      { id: 'kernel', name: 'Kernel', type: 'select', options: [{ value: 'rbf', label: 'RBF' }, { value: 'linear', label: 'Linear' }, { value: 'poly', label: 'Polynomial' }], defaultValue: 'rbf', description: 'Kernel type' },
    ],
    'random-forest': [
      { id: 'n_estimators', name: 'Number of Trees', type: 'number', min: 10, max: 200, step: 10, defaultValue: 100, description: 'Number of trees in the forest' },
      { id: 'max_depth', name: 'Max Depth', type: 'number', min: 1, max: 20, step: 1, defaultValue: 5, description: 'Maximum depth of each tree' },
    ],
    'neural-network': [
      { id: 'hidden_layers', name: 'Hidden Layers', type: 'number', min: 1, max: 5, step: 1, defaultValue: 2, description: 'Number of hidden layers' },
      { id: 'learning_rate', name: 'Learning Rate', type: 'number', min: 0.001, max: 0.1, step: 0.001, defaultValue: 0.01, description: 'Learning rate for optimizer' },
      { id: 'epochs', name: 'Epochs', type: 'number', min: 10, max: 500, step: 10, defaultValue: 100, description: 'Number of training epochs' },
    ],
  };

  return [...commonParams, ...(modelSpecificParams[modelId] || [])];
}

export function getDatasetInfo(datasetId: string): { name: string; description: string } {
  const datasetInfo: Record<string, { name: string; description: string }> = {
    'iris': { name: 'Iris', description: '3 classes of iris flowers with 4 features' },
    'wine': { name: 'Wine', description: '3 classes of wine cultivars with 13 features' },
    'breast-cancer': { name: 'Breast Cancer', description: 'Malignant vs benign tumors with 30 features' },
    'digits': { name: 'Digits', description: 'Handwritten digits (0-9) with 64 features' },
    'moons': { name: 'Moons', description: 'Two interleaving half circles (synthetic)' },
    'circles': { name: 'Circles', description: 'Concentric circles (synthetic)' },
    'blobs': { name: 'Blobs', description: 'Gaussian blobs (synthetic)' },
    'diabetes': { name: 'Diabetes', description: 'Diabetes progression data' },
    'regression': { name: 'Synthetic Regression', description: 'Generated regression data with noise' },
  };

  return datasetInfo[datasetId] || { name: datasetId, description: 'Unknown dataset' };
}

export function classNames(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Legacy functions expected by existing components
export function formatMetric(name: string, value: number): string {
  if (name.includes('accuracy') || name.includes('r2') || name.includes('score')) {
    return formatPercentage(value);
  }
  return formatNumber(value, 4);
}

export function metricColor(value: number, metricName: string): string {
  if (metricName.includes('accuracy') || metricName.includes('r2') || metricName.includes('score')) {
    return value > 0.7 ? 'text-green-600' : value > 0.5 ? 'text-yellow-600' : 'text-red-600';
  } else if (metricName.includes('loss') || metricName.includes('error') || metricName.includes('mse')) {
    return value < 0.1 ? 'text-green-600' : value < 0.3 ? 'text-yellow-600' : 'text-red-600';
  }
  return 'text-gray-600';
}
