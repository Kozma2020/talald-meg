const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const { createRoom, getRoom, removePlayerFromRooms} = require("./RoomManager");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", 
        methods: ["GET", "POST"]
    }
});

io.on("connection", (socket) => {
    console.log("Új kliens csatlakozott:", socket.id);

    socket.on("create_room", ({ roomId, playerName }) => {
        if(getRoom(roomId)) {
            socket.emit("error_message", "Ezzel a kóddal már létezik szoba!");
            return;
        }

        const room = createRoom(roomId, socket.id);
        room.players.push({
            id: socket.id,
            name: playerName,
            score: 0
        });

        socket.join(roomId);
        console.log(`Szoba létrehozva: ${roomId} (${playerName})`);

        io.to(roomId).emit("room_update", room);
    });

    socket.on("join_room", ({ roomId, playerName }) => {
        const room = getRoom(roomId);
        if (!room) {
            socket.emit("error_message", "Nem létezik ilyen szoba!");
            return;
        }

        const nameExists = room.players.some(p => p.name === playerName);
        if (nameExists) {
            socket.emit("error_message", "Ez a név már foglalt a szobában!");
            return;
        }

        if(playerName.length < 3 || playerName.length > 15) {
            socket.emit("error_message", "A névnek 3 és 15 karakter között kell lennie!");
            return;
        }

        room.players.push({
            id: socket.id,
            name: playerName,
            score: 0
        });
        
        socket.join(roomId);
        console.log(`${playerName} csatlakozott ide: ${roomId}`);

        io.to(roomId).emit("room_update", room);
    });

    socket.on("disconnect", () => {
    console.log("Kliens lecsatlakozott:", socket.id);

    const result = removePlayerFromRooms(socket.id);
    if (result && result.room) {
        io.to(result.roomId).emit("room_update", result.room);
    }
});
});

const PORT = 3001;
server.listen(PORT, () => {
    console.log(`Szerver fut: http://localhost:${PORT}`);
});