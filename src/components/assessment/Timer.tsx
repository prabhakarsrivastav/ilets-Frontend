import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

interface TimerProps {
  durationInSeconds?: number;
  onTimeUp?: () => void;
  value?: number;
}

const Timer = ({ durationInSeconds = 3600, onTimeUp, value }: TimerProps) => {
  const [internalTime, setInternalTime] = useState(durationInSeconds);
  
  const timeLeft = value !== undefined ? value : internalTime;

  useEffect(() => {
    if (value !== undefined) return;

    if (timeLeft <= 0) {
      onTimeUp?.();
      return;
    }

    const timerId = setInterval(() => {
      setInternalTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, onTimeUp, value]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex items-center gap-2 text-xl font-mono font-bold text-primary bg-primary/10 px-4 py-2 rounded-md w-fit mx-auto mb-6">
      <Clock className="w-5 h-5" />
      <span>{formatTime(timeLeft)}</span>
    </div>
  );
};

export default Timer;
