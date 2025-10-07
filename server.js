const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname));

let onlineUsers = [];

io.on('connection', (socket) => {
    console.log('A user connected');

    // New user joins
    socket.on('new user', (username) => {
        socket.username = username;
        onlineUsers.push(username);
        io.emit('online users', onlineUsers);
    });

    // Handle chat message
    socket.on('chat message', (data) => {
        io.emit('chat message', data);
    });

    // Handle disconnect
    socket.on('disconnect', () => {
        if (socket.username) {
            onlineUsers = onlineUsers.filter(user => user !== socket.username);
            io.emit('online users', onlineUsers);
        }
        console.log('A user disconnected');
    });
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
