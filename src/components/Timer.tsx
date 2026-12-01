import "./Timer.css";

interface TimerProps {
  secondsLeft: number;
  maxSeconds: number;
  hasStarted: boolean;
}

export function Timer({ secondsLeft, maxSeconds, hasStarted }: TimerProps) {
  const isDanger = hasStarted && secondsLeft <= 5;
  const isWarning = hasStarted && secondsLeft > 5 && secondsLeft <= 9;

  const statusClass = isDanger
    ? "timer--danger"
    : isWarning
      ? "timer--warning"
      : "";

  return (
    <div className={`timer ${statusClass}`}>
      <div className="timer__header">
        <span className="timer__label">Tiempo restante</span>
        <strong className="timer__seconds">
          {hasStarted ? `${secondsLeft}s` : `${maxSeconds}s (en espera)`}
        </strong>
      </div>
      <progress
        className="timer__bar"
        max={maxSeconds}
        value={hasStarted ? secondsLeft : maxSeconds}
      />
    </div>
  );
}