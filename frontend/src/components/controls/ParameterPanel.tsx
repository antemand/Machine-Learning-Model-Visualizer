import type { ParameterDef } from "../../types";

interface ParameterPanelProps {
  parameters: ParameterDef[];
  values: Record<string, any>;
  onChange: (name: string, value: any) => void;
}

export default function ParameterPanel({ parameters, values, onChange }: ParameterPanelProps) {
  if (!parameters || parameters.length === 0) {
    return <p className="text-sm text-gray-500 dark:text-gray-400">No parameters available</p>;
  }

  return (
    <div className="space-y-4">
      {parameters.map(param => (
        <div key={param.name}>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {param.label}
          </label>
          {param.type === "select" ? (
            <select
              value={values[param.name]?.toString() || param.default.toString()}
              onChange={e => onChange(param.name, e.target.value)}
              className="select-field"
              aria-label={param.label}
            >
              {param.options?.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          ) : (
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={param.min}
                max={param.max}
                step={param.step}
                value={values[param.name] ?? param.default}
                onChange={e => onChange(param.name, parseFloat(e.target.value))}
                className="flex-1 accent-primary-600"
                aria-label={param.label}
              />
              <span className="text-sm font-mono text-gray-600 dark:text-gray-400 w-12 text-right">
                {values[param.name] ?? param.default}
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
