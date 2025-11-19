import './ReplayControls.css';

interface ReplayControlsProps {
  currentMove: number;
  totalMoves: number;
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onStepBack: () => void;
  onStepForward: () => void;
  onReset: () => void;
  onEnd: () => void;
  onSeek: (move: number) => void;
  onExitReplay: () => void;
}

const ReplayControls = ({
  currentMove,
  totalMoves,
  isPlaying,
  onPlay,
  onPause,
  onStepBack,
  onStepForward,
  onReset,
  onEnd,
  onSeek,
  onExitReplay,
}: ReplayControlsProps) => {
  const progress = totalMoves > 0 ? (currentMove / totalMoves) * 100 : 0;

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const targetMove = Math.round(percentage * totalMoves);
    onSeek(Math.max(0, Math.min(totalMoves, targetMove)));
  };

  return (
    <div className="replay-controls">
      <div className="replay-header">
        <h3>Replay Mode</h3>
        <button onClick={onExitReplay} className="exit-replay-button">
          Exit
        </button>
      </div>

      <div className="move-counter">
        Move {currentMove} / {totalMoves}
      </div>

      <div className="progress-bar-container" onClick={handleProgressClick}>
        <div className="progress-bar-track">
          <div
            className="progress-bar-fill"
            style={{ width: `${progress}%` }}
          />
          <div
            className="progress-bar-thumb"
            style={{ left: `${progress}%` }}
          />
        </div>
      </div>

      <div className="control-buttons">
        <button
          onClick={onReset}
          className="control-button"
          disabled={currentMove === 0}
          title="Reset to start"
        >
          |&lt;&lt;
        </button>

        <button
          onClick={onStepBack}
          className="control-button"
          disabled={currentMove === 0}
          title="Step back"
        >
          &lt;&lt;
        </button>

        {isPlaying ? (
          <button
            onClick={onPause}
            className="control-button play-button"
            title="Pause"
          >
            ||
          </button>
        ) : (
          <button
            onClick={onPlay}
            className="control-button play-button"
            disabled={currentMove === totalMoves}
            title="Play"
          >
            &#9658;
          </button>
        )}

        <button
          onClick={onStepForward}
          className="control-button"
          disabled={currentMove === totalMoves}
          title="Step forward"
        >
          &gt;&gt;
        </button>

        <button
          onClick={onEnd}
          className="control-button"
          disabled={currentMove === totalMoves}
          title="Jump to end"
        >
          &gt;&gt;|
        </button>
      </div>
    </div>
  );
};

export default ReplayControls;
