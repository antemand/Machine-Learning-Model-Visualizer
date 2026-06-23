import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { trainModel, getModels, getDatasets } from '../services/api';

export function useTraining() {
  const [trainingParams, setTrainingParams] = useState({
    model: 'logistic-regression',
    dataset: 'moons',
    parameters: {},
  });

  const [trainingResult, setTrainingResult] = useState<any>(null);
  const [isTraining, setIsTraining] = useState(false);

  // Get available models
  const { data: models, isLoading: isLoadingModels } = useQuery({
    queryKey: ['models'],
    queryFn: getModels,
  });

  // Get available datasets
  const { data: datasets, isLoading: isLoadingDatasets } = useQuery({
    queryKey: ['datasets'],
    queryFn: getDatasets,
  });

  // Train model mutation
  const { mutate: startTraining, isPending: isTrainingPending } = useMutation({
    mutationFn: trainModel,
    onMutate: () => {
      setIsTraining(true);
      setTrainingResult(null);
    },
    onSuccess: (data) => {
      setTrainingResult(data);
      setIsTraining(false);
    },
    onError: (error) => {
      console.error('Training failed:', error);
      setIsTraining(false);
    },
  });

  const updateParams = (updates: Partial<typeof trainingParams>) => {
    setTrainingParams(prev => ({ ...prev, ...updates }));
  };

  const beginTraining = () => {
    startTraining(trainingParams);
  };

  return {
    models,
    datasets,
    trainingParams,
    trainingResult,
    isTraining: isTraining || isTrainingPending,
    isLoading: isLoadingModels || isLoadingDatasets,
    updateParams,
    beginTraining,
  };
}