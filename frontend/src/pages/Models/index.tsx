import { useState } from 'react';
import { useTraining } from '../../hooks/useTraining';
import { useTheme } from '../../hooks/useTheme';
import ParameterPanel from '../../components/controls/ParameterPanel';
import PlotlyChart from '../../components/charts/PlotlyChart';
import MetricGrid from '../../components/charts/MetricGrid';
import EducationPanel from '../../components/education/EducationPanel';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { classNames, getModelParameters } from '../../utils/helpers';

export default function ModelsPage() {
  const { trainingParams, trainingResult, isTraining, beginTraining } = useTraining();
  const { theme } = useTheme();
  const [showEducation, setShowEducation] = useState(true);

  const cardClasses = classNames(
    'card',
    theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
  );

  const parameters = getModelParameters(trainingParams.model);

  return (
    <div className="space-y-6">
      <div className={cardClasses}>
        <div className="p-4">
          <h1 className="text-2xl font-bold mb-2">Model Training</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Configure parameters and train {trainingParams.model} on {trainingParams.dataset} dataset
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            <button
              onClick={beginTraining}
              disabled={isTraining}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded disabled:bg-blue-300"
            >
              {isTraining ? 'Training...' : 'Start Training'}
            </button>

            <button
              onClick={() => setShowEducation(!showEducation)}
              className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 px-4 py-2 rounded"
            >
              {showEducation ? 'Hide' : 'Show'} Education
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <ParameterPanel
              parameters={parameters}
              values={trainingParams.parameters}
              onChange={(id, value) => {
                const updatedParams = { ...trainingParams.parameters, [id]: value };
                useTraining().updateParams({ parameters: updatedParams });
              }}
            />
          </div>

        <div className="lg:col-span-2 space-y-4">
          {isTraining && (
            <div className={cardClasses}>
              <div className="p-4 text-center">
                <LoadingSpinner size="large" />
                <p className="mt-2 text-gray-600 dark:text-gray-300">
                  Training {trainingParams.model} model...
                </p>
              </div>
            </div>
          )}

          {trainingResult && (
            <>
              <div className={cardClasses}>
                <MetricGrid
                  metrics={Object.fromEntries(
                    Object.entries(trainingResult.metrics).map(([name, value]) => [name, value as number])
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trainingResult.plots.map((plot: any, index: number) => (
                  <PlotlyChart key={index} plot={plot} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {showEducation && (
        <div className={cardClasses}>
          <EducationPanel modelId={trainingParams.model} />
        </div>
      )}
    </div>
  );
}