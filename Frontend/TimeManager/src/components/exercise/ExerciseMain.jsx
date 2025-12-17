import { useState, useEffect } from "react";
import { Play, Pause, Square } from "lucide-react";

function ExerciseMain() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (running) {
      timer = setInterval(() => setTime((t) => t + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [running]);

  const formatTime = (t) => {
    const m = Math.floor(t / 60);
    const s = t % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-2xl font-semibold">Ejercicio</h2>

      <div className="p-6 rounded-xl border bg-card text-center space-y-4">
        <div className="text-4xl font-bold">{formatTime(time)}</div>

        <div className="flex justify-center gap-4">
          <button onClick={() => setRunning(true)}>
            <Play />
          </button>
          <button onClick={() => setRunning(false)}>
            <Pause />
          </button>
          <button
            onClick={() => {
              setRunning(false);
              setTime(0);
            }}
          >
            <Square />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExerciseMain;
