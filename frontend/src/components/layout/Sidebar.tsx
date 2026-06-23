import { useNavigate, useLocation } from "react-router-dom";

const quickLinks = [
  { path: "/", icon: "🏠", label: "Home" },
  { path: "/models", icon: "🤖", label: "Models Explorer" },
  { path: "/playground", icon: "🎮", label: "Playground" },
  { path: "/about", icon: "📖", label: "About" },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 hidden lg:block p-4">
      <div className="sidebar-section">
        <span className="sidebar-label">Navigation</span>
        <div className="space-y-1">
          {quickLinks.map(link => (
            <button
              key={link.path}
              onClick={() => navigate(link.path)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                location.pathname === link.path
                  ? "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 font-medium"
                  : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </button>
          ))}
        </div>
      </div>
      
      <div className="sidebar-section mt-6">
        <span className="sidebar-label">Available Models</span>
        <div className="space-y-1">
          {[
            { id: "linear-regression", label: "Linear Regression", icon: "📈" },
            { id: "logistic-regression", label: "Logistic Regression", icon: "📊" },
            { id: "decision-tree", label: "Decision Tree", icon: "🌳" },
            { id: "knn", label: "K-Nearest Neighbors", icon: "📍" },
            { id: "svm", label: "SVM", icon: "✂️" },
            { id: "random-forest", label: "Random Forest", icon: "🌲" },
            { id: "neural-network", label: "Neural Network", icon: "🧠" },
          ].map(m => (
            <button
              key={m.id}
              onClick={() => navigate(`/models?model=${m.id}`)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <span>{m.icon}</span>
              <span>{m.label}</span>
            </button>
          ))}
        </div>
      </div>
      
      <div className="sidebar-section mt-6">
        <span className="sidebar-label">Datasets</span>
        <div className="space-y-1">
          {[
            { id: "moons", label: "Moons", icon: "🌙" },
            { id: "circles", label: "Circles", icon: "⭕" },
            { id: "blobs", label: "Blobs", icon: "🔵" },
            { id: "iris", label: "Iris", icon: "🌸" },
          ].map(d => (
            <button
              key={d.id}
              onClick={() => navigate(`/playground?dataset=${d.id}`)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <span>{d.icon}</span>
              <span>{d.label}</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
