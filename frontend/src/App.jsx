import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import Chat from './components/Chat';
import Login from './components/Login';
import { motion, AnimatePresence } from 'framer-motion';

const socket = io('http://localhost:5000');

function App() {
  const [user, setUser] = useState(null);
  const [room, setRoom] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);

  useEffect(() => {
    socket.on('connect', () => {
      console.log('Connected to server');
    });

    return () => {
      socket.off('connect');
    };
  }, []);

  const handleLogin = (username, roomName) => {
    setUser(username);
    setRoom(roomName);
    socket.emit('join_room', roomName);
  };

  return (
    <div className="app-container">
      <AnimatePresence mode='wait'>
        {!user ? (
          <motion.div
            key="login"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.4 }}
          >
            <Login onLogin={handleLogin} />
          </motion.div>
        ) : (
          <motion.div
            key="chat"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-4xl"
          >
            <Chat socket={socket} user={user} room={room} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
