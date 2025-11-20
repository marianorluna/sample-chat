const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const cors = require('cors');

const app = express();
app.use(cors());

// app.get('/:roomId/messages', (req, res) => {
//     const roomId = req.params.roomId;
//     // Retrieve messages for the specified room from database or storage
//   res.json(message);
// });

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const rooms = new Map();

wss.on('connection', (ws) => {
  console.log('New client connected');
  
  let currentRoom = null;
  let username = null;

  ws.on('message', (message) => {
    const data = JSON.parse(message);

    switch (data.type) {
      case 'join':
        username = data.username;
        currentRoom = data.room;
        
        if (!rooms.has(currentRoom)) {
          rooms.set(currentRoom, new Set());
          // save room to database or persistent storage here
        }
        
        rooms.get(currentRoom).add(ws);
        ws.username = username;
        ws.room = currentRoom;
        
        broadcast(currentRoom, {
          type: 'system',
          message: `${username} joined the room`,
          timestamp: new Date().toISOString()
        });
        
        console.log(`${username} joined room: ${currentRoom}`);
        break;

      case 'message':
        if (currentRoom && username) {
          broadcast(currentRoom, {
            type: 'message',
            username: username,
            message: data.message,
            timestamp: new Date().toISOString()
          });
          // Optionally save message to database or persistent storage here
          // rooms.get(currentRoom).messages.push({ username, message: data.message, timestamp: new Date() }
        }
        break;
    }
  });

  ws.on('close', () => {
    if (currentRoom && rooms.has(currentRoom)) {
      rooms.get(currentRoom).delete(ws);
      
      if (username) {
        broadcast(currentRoom, {
          type: 'system',
          message: `${username} left the room`,
          timestamp: new Date().toISOString()
        });
      }
      
      if (rooms.get(currentRoom).size === 0) {
        rooms.delete(currentRoom);
      }
    }
    console.log('Client disconnected');
  });
});

function broadcast(room, message) {
  if (rooms.has(room)) {
    rooms.get(room).forEach((ws) => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(message));
      }
    });
  }
}

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
