import { useRef, useEffect } from "react";
import type { PlotData } from "../../types";

interface PlotlyChartProps {
  plot: PlotData;
  className?: string;
}

export default function PlotlyChart({ plot, className = "" }: PlotlyChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const renderChart = async () => {
      try {
        const Plotly = await import("plotly.js-dist");
        const data = transformPlotData(plot);
        const layout = {
          title: plot.title || "",
          autosize: true,
          margin: { t: 40, r: 20, b: 40, l: 50 },
          paper_bgcolor: "transparent",
          plot_bgcolor: "transparent",
          font: { color: document.documentElement.classList.contains("dark") ? "#e5e7eb" : "#374151" },
          xaxis: { gridcolor: document.documentElement.classList.contains("dark") ? "#374151" : "#e5e7eb" },
          yaxis: { gridcolor: document.documentElement.classList.contains("dark") ? "#374151" : "#e5e7eb" },
          ...plot.layout,
        };
        const config = { responsive: true, displayModeBar: false };
        Plotly.newPlot(containerRef.current, data, layout, config);
      } catch (e) {
        console.error("Plotly render error:", e);
      }
    };
    renderChart();
    return () => {
      if (containerRef.current) {
        import("plotly.js-dist").then(Plotly => Plotly.purge(containerRef.current));
      }
    };
  }, [plot]);

  return (
    <div className={`card ${className}`}>
      <div ref={containerRef} className="w-full" style={{ minHeight: "350px" }} />
    </div>
  );
}

function transformPlotData(plot: PlotData): any[] {
  const d = plot.data;
  switch (plot.type) {
    case "scatter": {
      if (d.type === "regression") {
        return [
          { type: "scatter", mode: "markers", name: "Data", x: d.scatter_x, y: d.scatter_y, marker: { color: "#3B82F6", size: 6 } },
          { type: "scatter", mode: "lines", name: "Regression", x: d.line_x, y: d.line_y, line: { color: "#EF4444", width: 3 } },
        ];
      }
      const uniqueLabels = [...new Set(d.labels || [])];
      return uniqueLabels.map((label: any) => ({
        type: "scatter",
        mode: "markers",
        name: `Class ${label}`,
        x: (d.x || []).filter((_: any, i: number) => (d.labels || [])[i] === label),
        y: (d.y || []).filter((_: any, i: number) => (d.labels || [])[i] === label),
        marker: { size: 8, colorscale: "Viridis" },
      }));
    }
    case "contour": {
      return [
        { type: "contour", z: d.z, x: (d.x || [[0]])[0], y: (d.y || []).map((row: any) => (row as any[] || [0])[0]), colorscale: "Viridis", showscale: false, contours: { coloring: "heatmap" }, opacity: 0.7 },
        ...(() => {
          if (!d.points_x) return [];
          const labels = [...new Set(d.point_labels || [])];
          return labels.map((label: any) => ({
            type: "scatter",
            mode: "markers",
            name: `Class ${label}`,
            x: (d.points_x || []).filter((_: any, i: number) => (d.point_labels || [])[i] === label),
            y: (d.points_y || []).filter((_: any, i: number) => (d.point_labels || [])[i] === label),
            marker: { size: 8, line: { color: "white", width: 1 } },
          }));
        })(),
      ];
    }
    case "line": {
      return [{ type: "scatter", mode: "lines+markers", x: d.x, y: d.y, line: { color: "#8B5CF6", width: 2 }, marker: { color: "#8B5CF6", size: 4 } }];
    }
    default:
      return [{ type: "scatter", mode: "markers", x: [], y: [] }];
  }
}
