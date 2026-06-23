import { formatMetric, metricColor } from "../../utils/helpers";

interface MetricCardProps {
  label: string;
  value: number;
  keyName: string;
}

export default function MetricCard({ label, value, keyName }: MetricCardProps) {
  return (
    <div className="metric-card">
      <div className={`metric-value ${metricColor(value, keyName)}`}>
        {formatMetric(keyName, value)}
      </div>
      <div className="metric-label">{label}</div>
    </div>
  );
}
