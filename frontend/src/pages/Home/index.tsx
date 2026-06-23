import { useTraining } from '../../hooks/useTraining';
import { useTheme } from '../../hooks/useTheme';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { classNames } from '../../utils/helpers';

export default function HomePage() {
  const { models, datasets, isLoading, updateParams, beginTraining } = useTraining();
  const { theme } = useTheme();

  const cardClasses = classNames(
    'card hover:shadow-lg transition-shadow',
    theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
  );

  return (
    <div className="space-y-6">
      <div className={cardClasses}>
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-2">Machine Learning Model Visualizer</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Interactive educational platform for learning machine learning concepts through real-time visualizations
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-8">
          <LoadingSpinner size="large" />
          <p className="mt-2 text-gray-500">Loading models and datasets...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={cardClasses}>
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-4">Available Models</h2>
              <div className="space-y-3">
                {models?.map((model) => (
                  <div
                    key={model.id}
                    className="p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded cursor-pointer"
                    onClick={() => updateParams({ model: model.id })}
                  >
                    <div className="font-medium">{model.name}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{model.description}</div>
                    <div className="text-xs text-blue-500 mt-1">{model.task}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={cardClasses}>
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-4">Available Datasets</h2>
              <div className="space-y-3">
                {datasets?.map((dataset) => (
                  <div
                    key={dataset.id}
                    className="p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded cursor-pointer"
                    onClick={() => updateParams({ dataset: dataset.id })}
                  >
                    <div className="font-medium">{dataset.name}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{dataset.description}</div>
                    <div className="text-xs text-gray-400 mt-1">
                      {dataset.nSamples} samples • {dataset.nFeatures} features • {dataset.task}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={cardClasses}>
        <div className="p-4">
          <h2 className="text-xl font-semibold mb-4">Quick Start</h2>
          <div className="space-y-3">
            <button
              onClick={() => {
                updateParams({
                  model: 'logistic-regression',
                  dataset: 'moons',
                  parameters: { C: 1.0 }
                });
                beginTraining();
              }}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded transition-colors"
            >
              Try Logistic Regression on Moons Dataset
            </button>

            <button
              onClick={() => {
                updateParams({
                  model: 'linear-regression',
                  dataset: 'regression',
                  parameters: {}
                });
                beginTraining();
              }}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded transition-colors"
            >
              Try Linear Regression on Synthetic Data
            </button>

            <button
              onClick={() => {
                updateParams({
                  model: 'random-forest',
                  dataset: 'iris',
                  parameters: { n_estimators: 100 }
                });
                beginTraining();
              }}
              className="w-full bg-purple-500 hover:bg-purple-600 text-white py-2 px-4 rounded transition-colors"
            >
              Try Random Forest on Iris Dataset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}