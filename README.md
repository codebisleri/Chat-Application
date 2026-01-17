# Supersync Chat Application

A real-time chat application built with the MERN stack and Socket.io.

## Features
- **Real-time Messaging**: Instant message delivery using Socket.io.
- **Room System**: Join specific chat rooms to collaborate.
- **Message History**: Chat history is persisted in MongoDB.
- **Premium UI**: Modern dark theme with glassmorphism effects.

## Prerequisites
- Node.js installed
- MongoDB installed and running locally on `mongodb://127.0.0.1:27017`

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm run install-all
   ```

2. **Run the Application**:
   ```bash
   npm run dev
   ```

The application will start:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000

## Project Structure
- `backend/`: Node.js/Express server with Socket.io.
- `frontend/`: React application with custom CSS styling.
