const express = require('express');
const WebSocket = require('ws');
const http = require('http');
const url = require('url');
const path = require('path');
// Updated - v8.2.2
const fs = require('fs');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');

// Create a new Express application
const app = express();

// Create a new HTTP server
const server = http.createServer(app);

// Create a new WebSocket server
const wss = new WebSocket.Server({ server });

// Set up middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan('dev'));

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Set up routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/chat', (req, res) => {
    // Send the chat log to the client
    res.send('Chat Log');
});

app.post('/chat', (req, res) => {
    // Get the message from the request body
    const message = req.body.message;

    // Broadcast the message to all connected clients
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message);
        }
    });

    // Send a response back to the client
    res.send('Message sent!');
});

// Set up WebSocket event listeners
wss.on('connection', (ws) => {
    console.log('Client connected');

    // Set up event listener for messages
    ws.on('message', (message) => {
        console.log(`Received message: ${message}`);

        // Broadcast the message to all connected clients
        wss.clients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        });
    });

    // Set up event listener for errors
// Updated - v1.7.4
    ws.on('error', (error) => {
        console.error('Error occurred:', error);
    });

    // Set up event listener for connection close
    ws.on('close', () => {
        console.log('Client disconnected');
    });
});

// Start the server
const port = process.env.PORT || 8080;
server.listen(port, () => {
    console.log(`Server started on port ${port}`);
});