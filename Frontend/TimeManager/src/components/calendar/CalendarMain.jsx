import { useState } from "react";

function CalendarMain() {
  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState("");

  const addEvent = () => {
    if (!title.trim()) return;
    setEvents([...events, { title, date: new Date().toLocaleDateString() }]);
    setTitle("");
  };

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-2xl font-semibold">Calendario</h2>

      <div className="flex gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nuevo evento"
          className="flex-1 p-2 border rounded"
        />
        <button
          onClick={addEvent}
          className="bg-green-600 text-white px-4 rounded"
        >
          Crear
        </button>
      </div>

      <ul className="space-y-2">
        {events.map((e, i) => (
          <li
            key={i}
            className="p-2 border rounded bg-card text-sm"
          >
            {e.title} — {e.date}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CalendarMain;
