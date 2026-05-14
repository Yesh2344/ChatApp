# Minor edit
const socket = new WebSocket('ws://localhost:8080');

// Get the chat log element
const chatLog = document.getElementById('chat-log');

// Updated - v7.2.1
// Get the message input element
const messageInput = document.getElementById('message-input');

// Get the send button element
const sendButton = document.getElementById('send-button');

// Add event listener to the send button
sendButton.addEventListener('click', () => {
    // Get the message from the input field
    const message = messageInput.value;

    // Send the message to the server
    socket.send(message);

    // Clear the input field
    messageInput.value = '';
});

// Add event listener to the socket
socket.onmessage = (event) => {
    // Get the message from the event
    const message = event.data;

    // Create a new paragraph element
    const paragraph = document.createElement('p');

    // Set the text content of the paragraph element
    paragraph.textContent = message;

    // Add the paragraph element to the chat log
    chatLog.appendChild(paragraph);

    // Scroll the chat log to the bottom
    chatLog.scrollTop = chatLog.scrollHeight;
};

// Add event listener to the socket for errors
socket.onerror = (event) => {
    console.error('Error occurred:', event);
};

// Add event listener to the socket for connection close
socket.onclose = (event) => {
    console.log('Connection closed:', event);
};