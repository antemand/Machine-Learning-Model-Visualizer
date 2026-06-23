import { useTheme } from '../../hooks/useTheme';
import { classNames } from '../../utils/helpers';

export default function AboutPage() {
  const { theme } = useTheme();

  const cardClasses = classNames(
    'card',
    theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
  );

  return (
    <div className="space-y-6">
      <div className={cardClasses}>
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-4">About ML Model Visualizer</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            An interactive educational platform for learning machine learning concepts through real-time visualizations and hands-on experimentation.
          </p>
        </div>
      </div>

      <div className={cardClasses}>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-5 h-5 bg-blue-500 rounded-full mt-1"></div>
                <div>
                  <h3 className="font-medium">7 Machine Learning Models</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Linear Regression, Logistic Regression, Decision Tree, K-Nearest Neighbors, SVM, Random Forest, Neural Network
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-5 h-5 bg-green-500 rounded-full mt-1"></div>
                <div>
                  <h3 className="font-medium">9 Built-in Datasets</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Iris, Wine, Breast Cancer, Digits, plus synthetic datasets (Moons, Circles, Blobs)
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-5 h-5 bg-purple-500 rounded-full mt-1"></div>
                <div>
                  <h3 className="font-medium">Interactive Visualizations</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Decision boundaries, loss curves, regression lines, scatter plots using Plotly.js
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-5 h-5 bg-yellow-500 rounded-full mt-1"></div>
                <div>
                  <h3 className="font-medium">Real-time Training</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Adjust parameters and see results instantly with animation controls
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={cardClasses}>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Tech Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
              <div className="font-semibold">Frontend</div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                React 18 + TypeScript<br />
                Vite<br />
                Tailwind CSS<br />
                Plotly.js
              </div>
            </div>

            <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
              <div className="font-semibold">Backend</div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                Python 3.12+<br />
                FastAPI<br />
                scikit-learn<br />
                NumPy/Pandas
              </div>
            </div>

            <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
              <div className="font-semibold">State Management</div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                React Query<br />
                React Router<br />
                Custom Hooks
              </div>
            </div>

            <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
              <div className="font-semibold">Deployment</div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                Docker<br />
                Nginx<br />
                Uvicorn
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={cardClasses}>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">How to Use</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium mb-2">1. Select a Model and Dataset</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Choose from various machine learning models and datasets on the home page.
              </p>
            </div>

            <div>
              <h3 className="font-medium mb-2">2. Configure Parameters</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Adjust model parameters using the parameter panel to see how they affect performance.
              </p>
            </div>

            <div>
              <h3 className="font-medium mb-2">3. Train and Visualize</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Click "Start Training" to train the model and view interactive visualizations of the results.
              </p>
            </div>

            <div>
              <h3 className="font-medium mb-2">4. Learn with Education Panel</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Read detailed explanations about each algorithm with mathematical intuition.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className={cardClasses}>
        <div className="p-6 text-center">
          <p className="text-gray-600 dark:text-gray-300">
            © {new Date().getFullYear()} Machine Learning Model Visualizer. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Built with ❤️ for ML education
          </p>
        </div>
      </div>
    </div>
  );
}