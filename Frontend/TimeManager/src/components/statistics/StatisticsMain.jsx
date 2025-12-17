import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Lun", exercise: 40, study: 30, tasks: 20 },
  { name: "Mar", exercise: 30, study: 20, tasks: 10 },
  { name: "Mié", exercise: 20, study: 40, tasks: 30 },
  { name: "Jue", exercise: 50, study: 20, tasks: 15 },
  { name: "Vie", exercise: 35, study: 25, tasks: 20 },
];

function StatisticsMain() {
  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-semibold">Estadísticas Semanales</h2>

      <div className="w-full h-80 p-4 border rounded-xl bg-card">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="exercise" fill="#22c55e" />
            <Bar dataKey="study" fill="#3b82f6" />
            <Bar dataKey="tasks" fill="#f97316" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default StatisticsMain;
