import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  Dumbbell,
  BookOpen,
  Home,
  Calendar,
  BarChart,
  Shield
} from "lucide-react";

function MainSidebar() {
  const [expanded, setExpanded] = useState(false);

  const links = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/chat", label: "Chats", icon: MessageSquare },
    { to: "/exercise", label: "Ejercicio", icon: Dumbbell },
    { to: "/study", label: "Estudio", icon: BookOpen },
    { to: "/tasks", label: "Tareas", icon: Home },
    { to: "/calendar", label: "Calendario", icon: Calendar },
    { to: "/statistics", label: "Estadísticas", icon: BarChart },
    { to: "/admin", label: "Admin", icon: Shield }
  ];

  return (
    <aside
      className={`h-full bg-card border-r transition-all duration-300 ${
        expanded ? "w-64" : "w-20"
      }`}
    >
      <div className="flex flex-col h-full p-4">
        <button
          onClick={() => setExpanded(!expanded)}
          className="mb-6 text-sm font-medium"
        >
          {expanded ? "Cerrar" : "Menú"}
        </button>

        <nav className="flex flex-col gap-3">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition"
            >
              <Icon size={20} />
              {expanded && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
}

export default MainSidebar;
