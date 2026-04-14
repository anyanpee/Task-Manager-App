import type { TaskMap } from '../types';

interface Props {
  history: TaskMap[];
  historyIndex: number;
  onTravel: (index: number) => void;
  onUndo: () => void;
  onRedo: () => void;
}

export default function TimeTravelSlider({ history, historyIndex, onTravel, onUndo, onRedo }: Props) {
  const max = history.length - 1;

  return (
    <div className="time-travel">
      <button onClick={onUndo} disabled={historyIndex === 0}>← Undo</button>
      <div className="slider-wrap">
        <span className="slider-label">History</span>
        <input
          type="range"
          min={0}
          max={max}
          value={historyIndex}
          onChange={e => onTravel(Number(e.target.value))}
        />
        <span className="slider-pos">{historyIndex + 1} / {max + 1}</span>
      </div>
      <button onClick={onRedo} disabled={historyIndex === max}>Redo →</button>
    </div>
  );
}
