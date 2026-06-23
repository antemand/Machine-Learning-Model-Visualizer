import { useState } from 'react';
import { useTraining } from '../../hooks/useTraining';
import { useTheme } from '../../hooks/useTheme';
import ParameterPanel from '../../components/controls/ParameterPanel';
import PlotlyChart from '../../components/charts/PlotlyChart';
import { classNames, getModelParameters, getDatasetInfo } from '../../utils/helpers';
import { generateDataset } from '../../services/api';

export default function PlaygroundPage() {
  const { trainingParams, trainingResult, isTraining, beginTraining, updateParams } = useTraining();
  const { theme } = useTheme();
  const [customDataset, setCustomDataset] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const cardClasses = classNames(
    'card',
    theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
  );

  const parameters = getModelParameters(trainingParams.model);
  const datasetInfo = getDatasetInfo(trainingParams.dataset);

  const handleGenerateDataset = async () => {
    try {
      setIsGenerating(true);
      const data = await generateDataset('moons', 200, 0.1);
      setCustomDataset(data);
    } catch (error) {
      console.error('Dataset generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className={cardClasses}>
        <div className="p-4">
          <h1 className="text-2xl font-bold mb-2">Playground</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Experiment with different models, datasets, and parameters
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className={cardClasses}>
            <div className="p-4">
              <h3 className="font-semibold mb-3">Model Configuration</h3>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium">Model:</span> {trainingParams.model}
                </div>
                <div>
                  <span className="font-medium">Dataset:</span> {trainingParams.dataset}
                </div>
                <div className="mt-3">
                  <span className="font-medium block mb-1">Description:</span>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {datasetInfo.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className={cardClasses}>
            <div className="p-4">
              <h3 className="font-semibold mb-3">Parameters</h3>
              <ParameterPanel
                parameters={parameters}
                values={trainingParams.parameters}
                onChange={(id, value) => {
                  const updatedParams = { ...trainingParams.parameters, [id]: value };
                  updateParams({ parameters: updatedParams });
                }}
              />
            </div>
          </div>

          <div className={cardClasses}>
            <div className="p-4 space-y-2">
              <button
                onClick={beginTraining}
                disabled={isTraining}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded disabled:bg-blue-300"
              >
                {isTraining ? 'Training...' : 'Train Model'}
              </button>

              <button
                onClick={handleGenerateDataset}
                disabled={isGenerating}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded disabled:bg-green-300"
              >
                {isGenerating ? 'Generating...' : 'Generate Custom Dataset'}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          {customDataset && (
            <div className={cardClasses}>
              <div className="p-4">
                <h3 className="font-semibold mb-3">Custom Dataset Visualization</h3>
                <PlotlyChart
                  plot={{
                    type: 'scatter',
                    title: 'Generated Dataset',
                    data: {
                      x: customDataset.X?.[0] || [],
                      y: customDataset.X?.[1] || [],
                      labels: customDataset.y,
                    },
                  }}
                />
              </div>
            </div>
          )}

          {trainingResult && (
            <div className="space-y-4">
              <div className={cardClasses}>
                <div className="p-4">
                  <h3 className="font-semibold mb-3">Training Results</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {Object.entries(trainingResult.metrics).map(([name, value]) => (
                      <div key={name} className="flex justify-between">
                        <span className="font-medium">{name}:</span>
                        <span>{typeof value === 'number' ? value.toFixed(4) : String(value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trainingResult.plots.map((plot: any, index: number) => (
                  <PlotlyChart key={index} plot={plot} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}