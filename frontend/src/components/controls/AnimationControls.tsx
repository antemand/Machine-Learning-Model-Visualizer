import type { AnimationState } from "../../types";

interface AnimationControlsProps {
  animation: AnimationState;
  onPlay: () => void;
  onPause: () => void;
  onRestart: () => void;
  onSpeedChange: (speed: number) => void;
}

export default function AnimationControls({ animation, onPlay, onPause, onRestart, onSpeedChange }: AnimationControlsProps) {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <button
            onClick={animation.isPlaying ? onPause : onPlay}
            className="btn-primary !px-3 !py-1.5 text-sm"
            disabled={(animation.epoch || 0) >= (animation.totalEpochs || 0)}
            aria-label={animation.isPlaying ? "Pause animation" : "Play animation"}
          >
            {animation.isPlaying ? "⏸ Pause" : "▶ Play"}
          </button>
          <button
            onClick={onRestart}
            className="btn-secondary !px-3 !py-1.5 text-sm"
            aria-label="Restart animation"
          >
            ⏹ Restart
          </button>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs text-gray-500 dark:text-gray-400">Speed:</label>
          <select
            value={animation.speed}
            onChange={e => onSpeedChange(parseFloat(e.target.value))}
            className="text-sm border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-800"
            aria-label="Animation speed"
          >
            <option value="0.5">0.5x</option>
            <option value="1">1x</option>
            <option value="2">2x</option>
            <option value="4">4x</option>
          </select>
        </div>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
        <div
          className="bg-primary-600 h-2 rounded-full transition-all duration-200"
          style={{ width: `${(animation.progress || 0) * 100}%` }}
        />
      </div>
      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-right">
        Epoch {animation.epoch} / {animation.totalEpochs}
      </div>
    </div>
  );
}
