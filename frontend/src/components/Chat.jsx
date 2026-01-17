import React, { useState, useEffect, useRef } from 'react';
import { Send, Hash, Users, MoreVertical, Paperclip, Smile } from 'lucide-react';
import { motion } from 'framer-motion';

const Chat = ({ socket, user, room }) => {
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);
    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        socket.on('receive_message', (data) => {
            setMessages((prev) => [...prev, data]);
        });

        socket.on('load_messages', (data) => {
            setMessages(data);
        });

        return () => {
            socket.off('receive_message');
            socket.off('load_messages');
        };
    }, [socket]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const sendMessage = (e) => {
        e.preventDefault();
        if (message.trim()) {
            const messageData = {
                room,
                sender: user,
                text: message,
                timestamp: new Date().toISOString()
            };
            socket.emit('send_message', messageData);
            setMessage('');
        }
    };

    return (
        <div className="chat-container glass-morphism">
            <div className="chat-header">
                <div className="header-info">
                    <div className="room-icon">
                        <Hash size={24} />
                    </div>
                    <div>
                        <h2 className="room-name">{room}</h2>
                        <div className="status-indicator">
                            <span className="dot"></span>
                            <span>Live Session</span>
                        </div>
                    </div>
                </div>
                <div className="header-actions">
                    <button className="icon-button"><Users size={20} /></button>
                    <button className="icon-button"><MoreVertical size={20} /></button>
                </div>
            </div>

            <div className="messages-area">
                {messages.map((msg, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`message-wrapper ${msg.sender === user ? 'own' : 'other'}`}
                    >
                        <div className="message-meta">
                            <span className="sender-name">{msg.sender}</span>
                            <span className="timestamp">
                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                        <div className="message-bubble">
                            {msg.text}
                        </div>
                    </motion.div>
                ))}
                <div ref={chatEndRef} />
            </div>

            <div className="input-area">
                <form onSubmit={sendMessage} className="input-form">
                    <div className="chat-input-wrapper">
                        <input
                            type="text"
                            placeholder="Type your message..."
                            className="chat-input"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="send-button" disabled={!message.trim()}>
                        <Send size={20} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Chat;
