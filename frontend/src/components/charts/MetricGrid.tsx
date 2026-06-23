import MetricCard from "./MetricCard";

interface MetricGridProps {
  metrics: Record<string, number>;
}

const METRIC_LABELS: Record<string, string> = {
  accuracy: "Accuracy",
  precision: "Precision",
  recall: "Recall",
  f1: "F1 Score",
  mse: "MSE",
  rmse: "RMSE",
  mae: "MAE",
  r2: "R²",
};

export default function MetricGrid({ metrics }: MetricGridProps) {
  if (!metrics || Object.keys(metrics).length === 0) return null;
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {Object.entries(metrics).map(([key, value]) => (
        <MetricCard key={key} label={METRIC_LABELS[key] || key} value={value} keyName={key} />
      ))}
    </div>
  );
}
