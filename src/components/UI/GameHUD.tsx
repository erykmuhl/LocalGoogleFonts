import './GameHUD.css';

interface GameHUDProps {
  score: number;
  streak: number;
  timeRemaining: number;
  correctAnswers: number;
  totalQuestions: number;
  onBack: () => void;
}

export default function GameHUD({
  score,
  streak,
  timeRemaining,
  correctAnswers,
  totalQuestions,
  onBack
}: GameHUDProps) {
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimeColor = (): string => {
    if (timeRemaining <= 10) return 'var(--neon-pink)';
    if (timeRemaining <= 30) return 'var(--neon-yellow)';
    return 'var(--neon-blue)';
  };

  const progress = (correctAnswers / totalQuestions) * 100;

  return (
    <div className="game-hud">
      <div className="hud-left">
        <button className="hud-back-btn" onClick={onBack} title="Zurück zum Dashboard">
          ×
        </button>

        <div className="hud-stat">
          <span className="hud-label">Score</span>
          <span className="hud-value glow-blue">{score.toLocaleString()}</span>
        </div>

        {streak > 0 && (
          <div className="hud-stat streak-stat">
            <span className="hud-label">Streak</span>
            <span className="hud-value glow-yellow">
              🔥 {streak}x
            </span>
          </div>
        )}
      </div>

      <div className="hud-center">
        <div className="hud-timer" style={{ color: getTimeColor() }}>
          <svg className="timer-circle" viewBox="0 0 100 100">
            <circle
              className="timer-bg"
              cx="50"
              cy="50"
              r="45"
            />
            <circle
              className="timer-progress"
              cx="50"
              cy="50"
              r="45"
              style={{
                stroke: getTimeColor(),
                strokeDashoffset: 283 - (283 * timeRemaining) / 120
              }}
            />
          </svg>
          <span className="timer-text">{formatTime(timeRemaining)}</span>
        </div>
      </div>

      <div className="hud-right">
        <div className="hud-progress">
          <span className="progress-label">
            {correctAnswers} / {totalQuestions}
          </span>
          <div className="progress-bar-container">
            <div
              className="progress-bar-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
