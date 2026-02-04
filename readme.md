# Express Backend Server

## How to run the server

1. Install dependencies:
   npm install express

2. Start the server:
   node server.js

3. The server will run on:
   http://localhost:3000

## Available endpoints

GET /
Returns: Hello from the backend!

GET /about
Returns: This is the about page of the backend server.

GET /api/users
Returns a list of users in JSON format.

POST /api/login
Accepts email and password in the request body.

- Success response: 200 OK
- Failure response: 401 Unauthorized
