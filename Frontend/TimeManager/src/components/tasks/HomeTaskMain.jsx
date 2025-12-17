import { useState } from "react";

function HomeTasksMain() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { name: task }]);
    setTask("");
  };

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-2xl font-semibold">Tareas del Hogar</h2>

      <div className="flex gap-2">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="flex-1 p-2 border rounded"
          placeholder="Nueva tarea"
        />
        <button
          onClick={addTask}
          className="bg-green-600 text-white px-4 rounded"
        >
          Agregar
        </button>
      </div>

      <ul className="space-y-2">
        {tasks.map((t, i) => (
          <li
            key={i}
            className="p-2 border rounded bg-card text-sm"
          >
            {t.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HomeTasksMain;
