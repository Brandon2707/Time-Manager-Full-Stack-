import { useState } from "react";
import { Send } from "lucide-react";

const mockChats = [
  { id: 1, name: "Equipo de Estudio" },
  { id: 2, name: "Proyecto Final" },
  { id: 3, name: "Rutina Fitness" }
];

function ChatMain() {
  const [selectedChat, setSelectedChat] = useState(mockChats[0]);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { from: "Sistema", text: "Bienvenido al chat" }
  ]);

  const sendMessage = () => {
    if (!message.trim()) return;

    setMessages([...messages, { from: "Tú", text: message }]);
    setMessage("");
  };

  return (
    <div className="flex h-full">
      {/* Sidebar Chats */}
      <aside className="w-64 border-r bg-card p-4">
        <h3 className="font-semibold mb-4">Chats</h3>
        <ul className="space-y-2">
          {mockChats.map((chat) => (
            <li
              key={chat.id}
              onClick={() => setSelectedChat(chat)}
              className={`p-2 rounded cursor-pointer ${
                selectedChat.id === chat.id
                  ? "bg-green-100"
                  : "hover:bg-muted"
              }`}
            >
              {chat.name}
            </li>
          ))}
        </ul>
      </aside>

      {/* Mensajes */}
      <div className="flex flex-col flex-1">
        <div className="border-b p-4 font-semibold">
          {selectedChat.name}
        </div>

        <div className="flex-1 p-4 overflow-y-auto space-y-2">
          {messages.map((msg, idx) => (
            <div key={idx} className="text-sm">
              <strong>{msg.from}: </strong>
              {msg.text}
            </div>
          ))}
        </div>

        <div className="p-4 border-t flex gap-2">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Escribe un mensaje..."
            className="flex-1 p-2 border rounded"
          />
          <button
            onClick={sendMessage}
            className="px-4 bg-green-600 text-white rounded"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatMain;
cont