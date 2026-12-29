import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:3001");

function App() {
  const [playerName, setPlayerName] = useState("");
  const [roomId, setRoomId] = useState("");
  const [room, setRoom] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    socket.on("room_update", (updatedRoom) => {
      setRoom(updatedRoom);
      setError("");
    });

    socket.on("error_message", (msg) => {
      setError(msg);
    });

    return () => {
      socket.off("room_update");
      socket.off("error_message");
    };
  }, []);

  const handleCreateRoom = () => {
    if (!playerName || !roomId) return;
    socket.emit("create_room", { roomId, playerName });
  };

  const handleJoinRoom = () => {
    if (!playerName || !roomId) return;
    socket.emit("join_room", { roomId, playerName });
  };

  if (room) {
    return (
      <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
        <h2>Szobakód: {room.id}</h2>
        <p>Állapot: <strong>{room.state}</strong></p>

        <h3>Játékosok ({room.players.length}):</h3>
        <ul>
          {room.players.map((p) => (
            <li key={p.id}>
              {p.name} {p.id === room.hostId ? "(Host)" : ""} – {p.score} pont
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h2>Dobble Teszt Lobby</h2>

      <div style={{ marginBottom: "1rem" }}>
        <input
          placeholder="Neved"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <input
          placeholder="Szobakód"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
        />
      </div>

      <button onClick={handleCreateRoom} style={{ marginRight: "0.5rem" }}>
        Szoba létrehozása
      </button>
      <button onClick={handleJoinRoom}>
        Csatlakozás
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default App;