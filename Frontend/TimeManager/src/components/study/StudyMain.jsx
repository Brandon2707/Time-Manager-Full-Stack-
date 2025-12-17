import { useState } from "react";

function StudyMain() {
  const [topic, setTopic] = useState("");
  const [minutes, setMinutes] = useState(25);
  const [started, setStarted] = useState(false);

  const startSession = () => {
    setStarted(true);
  };

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-2xl font-semibold">Estudio</h2>

      {!started ? (
        <div className="p-6 border rounded-xl bg-card space-y-4">
          <input
            placeholder="Tema de estudio"
            className="w-full p-2 border rounded"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
          <input
            type="number"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            className="w-full p-2 border rounded"
          />
          <button
            onClick={startSession}
            className="w-full bg-green-600 text-white py-2 rounded"
          >
            Iniciar Sesión
          </button>
        </div>
      ) : (
        <div className="p-6 border rounded-xl bg-card text-center">
          <p className="text-lg">Estudiando: {topic}</p>
          <p className="text-sm text-muted-foreground">
            Duración: {minutes} minutos
          </p>
        </div>
      )}
    </div>
  );
}

export default StudyMain;
