const { GAME_STATES } = require("./GameStates");

const rooms = new Map();

function createRoom(roomId, hostSocketId) {
    const room = {
        id: roomId,
        hostId: hostSocketId,
        state: GAME_STATES.WAITING,
        players: [],
        deck: [],
        roundId: 0,
        centerCard: null
    };

    rooms.set(roomId, room);
    return room;
}

function getRoom(roomId) {
    return rooms.get(roomId);
}

function removePlayerFromRooms(socketId) {
    for (const [roomId, room] of rooms.entries()) {
        const index = room.players.findIndex((p) => p.id === socketId);

        if (index !== -1) {
            room.players.splice(index, 1);

            if (room.players.length === 0) {
                rooms.delete(roomId);
                return { roomId, room: null };
            }

            if (room.hostId === socketId) {
                room.hostId = room.players[0].id;
            }

            return { roomId, room };
        }
    }
    return null;
}

module.exports = { createRoom, getRoom, removePlayerFromRooms };
