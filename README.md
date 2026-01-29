# ChatApp
[![License](https://img.shields.io/github/license/mashape/apistatus.svg)](https://github.com/mashape/apistatus)
[![Build Status](https://travis-ci.org/mashape/apistatus.svg?branch=master)](https://travis-ci.org/mashape/apistatus)
[![CodeFactor](https://www.codefactor.io/repository/github/mashape/apistatus/badge)](https://www.codefactor.io/repository/github/mashape/apistatus)
## Table of Contents
1. [Introduction](#introduction)
2. [Installation](#installation)
3. [Usage](#usage)
4. [API Documentation](#api-documentation)
5. [Tests](#tests)
6. [Configuration](#configuration)
7. [License](#license)

## Introduction
ChatApp is a real-time chat application that utilizes WebSocket technology to facilitate seamless communication between users.

## Installation
To install ChatApp, follow these steps:
1. Clone the repository using `git clone https://github.com/username/ChatApp.git`
2. Navigate to the project directory using `cd ChatApp`
3. Install dependencies using `npm install`
4. Start the application using `npm start`

## Usage
To use ChatApp, simply navigate to `http://localhost:8080` in your web browser and start chatting with your friends.

## API Documentation
ChatApp provides the following API endpoints:
- `GET /`: Returns the main chat application page
- `GET /chat`: Returns the chat log
- `POST /chat`: Sends a new message to the chat log

## Tests
To run tests, use the command `npm test`

## Configuration
ChatApp uses environment variables for configuration. Create a `.env` file with the following variables:
- `PORT=8080`
- `HOST=localhost`

## License
ChatApp is licensed under the MIT License.