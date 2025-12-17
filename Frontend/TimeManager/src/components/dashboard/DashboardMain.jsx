import { BarChart, Clock, Dumbbell, BookOpen, Home } from "lucide-react";

function StatCard({ icon: Icon, title, value }) {
  return (
    <div className="p-4 rounded-xl border bg-card flex items-center gap-4">
      <Icon size={28} className="text-green-600" />
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="text-xl font-semibold">{value}</p>
      </div>
    </div>
  );
}

function DashboardMain() {
  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-semibold">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard icon={Clock} title="Tiempo Total" value="12h 30m" />
        <StatCard icon={Dumbbell} title="Ejercicio" value="4h" />
        <StatCard icon={BookOpen} title="Estudio" value="5h" />
        <StatCard icon={Home} title="Tareas del Hogar" value="3h 30m" />
        <StatCard icon={BarChart} title="Productividad" value="85%" />
      </div>

      <div className="p-6 rounded-xl border bg-card">
        <h3 className="text-lg font-semibold mb-2">Actividad Reciente</h3>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>✔ Sesión de estudio completada</li>
          <li>✔ Ejercicio registrado</li>
          <li>✔ Tarea del hogar finalizada</li>
        </ul>
      </div>
    </div>
  );
}

export default DashboardMain;
