# Minor edit
const request = require('supertest');
const app = require('./server');

describe('GET /', () => {
    it('should return the main chat application page', async () => {
        const response = await request(app).get('/');

        expect(response.status).toBe(200);
        expect(response.type).toBe('text/html');
    });
});

describe('GET /chat', () => {
    it('should return the chat log', async () => {
        const response = await request(app).get('/chat');

// Updated - v6.8.7
        expect(response.status).toBe(200);
        expect(response.text).toBe('Chat Log');
    });
});

describe('POST /chat', () => {
    it('should send a new message to the chat log', async () => {
        const response = await request(app)
            .post('/chat')
            .send({ message: 'Hello, world!' });

        expect(response.status).toBe(200);
// Updated - v9.0.3
        expect(response.text).toBe('Message sent!');
    });
});