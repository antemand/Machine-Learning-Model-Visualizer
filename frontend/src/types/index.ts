export interface PlotData {
  type: 'scatter' | 'contour' | 'line';
  title?: string;
  data: {
    type?: 'regression' | 'classification';
    x?: number[] | undefined;
    y?: number[] | undefined;
    labels?: number[] | undefined;
    scatter_x?: number[];
    scatter_y?: number[];
    line_x?: number[];
    line_y?: number[];
    z?: number[][];
    points_x?: number[] | undefined;
    points_y?: number[] | undefined;
    point_labels?: number[] | undefined;
    [key: string]: any;
  };
  layout?: any;
}

export interface Metric {
  name: string;
  value: number | string;
  unit?: string;
}

export interface ModelParameter {
  id: string;
  name: string;
  type: 'number' | 'select' | 'boolean' | 'range';
  min?: number;
  max?: number;
  step?: number;
  options?: { value: string; label: string }[];
  defaultValue: any;
  description: string;
}

export interface TrainingState {
  isTraining: boolean;
  progress: number;
  result?: any;
  error?: string;
}

export interface PageProps {
  className?: string;
}

export interface EducationContent {
  title: string;
  sections: {
    title: string;
    content: string;
    math?: string;
  }[];
}

export interface AnimationState {
  isPlaying: boolean;
  speed: number;
  currentStep: number;
  totalSteps: number;
}

export interface ParameterDef {
  id: string;
  name: string;
  label: string;
  type: 'number' | 'select' | 'boolean' | 'range';
  min?: number;
  max?: number;
  step?: number;
  options?: { value: string; label: string }[];
  default: any;
  defaultValue?: any;
  description?: string;
}

export interface ParameterPanelProps {
  parameters: ParameterDef[];
  values: Record<string, any>;
  onChange: (name: string, value: any) => void;
}

export interface AnimationState {
  isPlaying: boolean;
  speed: number;
  currentStep: number;
  totalSteps: number;
  epoch?: number | undefined;
  totalEpochs?: number | undefined;
  progress?: number | undefined;
}

export interface MetricGridProps {
  metrics: Record<string, number>;
}
