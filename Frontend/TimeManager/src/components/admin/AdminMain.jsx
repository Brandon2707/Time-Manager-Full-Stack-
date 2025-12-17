import { useState } from "react";

const mockUsers = [
  { id: 1, username: "admin", role: "admin", active: true },
  { id: 2, username: "user1", role: "user", active: true },
  { id: 3, username: "user2", role: "user", active: false },
];

function AdminMain() {
  const [users, setUsers] = useState(mockUsers);

  const toggleActive = (id) => {
    setUsers(
      users.map((u) =>
        u.id === id ? { ...u, active: !u.active } : u
      )
    );
  };

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-2xl font-semibold">Panel de Administración</h2>

      <table className="w-full border rounded-xl overflow-hidden">
        <thead className="bg-muted">
          <tr>
            <th className="p-2 text-left">Usuario</th>
            <th className="p-2 text-left">Rol</th>
            <th className="p-2 text-left">Estado</th>
            <th className="p-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-t">
              <td className="p-2">{u.username}</td>
              <td className="p-2">{u.role}</td>
              <td className="p-2">
                {u.active ? "Activo" : "Inactivo"}
              </td>
              <td className="p-2 text-center">
                <button
                  onClick={() => toggleActive(u.id)}
                  className="px-3 py-1 bg-green-600 text-white rounded"
                >
                  Cambiar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminMain;
