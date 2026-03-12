# TaskVault API

## Description
TaskVault API is a secure REST API built using Node.js and Express for managing users.

## Features

- User registration
- User login
- JWT authentication
- Rate limiting
- Password hashing
- Logging system

## Technologies

- Node.js
- Express.js
- MongoDB
- bcrypt
- jsonwebtoken
- winston
- express-rate-limit

## Installation

1. Clone repository

git clone <repo>

2. Install dependencies

npm install

3. Create .env file

PORT=5000
JWT_SECRET=your_secret
MONGO_URI=mongodb://localhost:27017/taskvault

4. Run server

node server.js

# Documentation
### Register
POST /api/auth/register
![alt text](image.png)

### Login
POST /api/auth/login
![alt text](image-1.png)

### Get User
GET /api/users/me
![alt text](image-2.png)