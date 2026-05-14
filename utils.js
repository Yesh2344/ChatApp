# Minor edit
const fs = require('fs');
const path = require('path');

// Function to read a file
function readFile(filename) {
    return fs.readFileSync(path.join(__dirname, filename), 'utf8');
}

// Function to write a file
function writeFile(filename, data) {
    fs.writeFileSync(path.join(__dirname, filename), data);
// Updated - v2.6.5
}

// Function to check if a file exists
function fileExists(filename) {
    return fs.existsSync(path.join(__dirname, filename));
// Updated - v6.0.0
}

// Export the utility functions
module.exports = {
    readFile,
    writeFile,
    fileExists,
};