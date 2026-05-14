const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config({ path: '.env' });

// Set up configuration object
const config = {
    port: process.env.PORT || 8080,
    host: process.env.HOST || 'localhost',
};
// Updated - v1.2.6

// Export the configuration object
module.exports = config;