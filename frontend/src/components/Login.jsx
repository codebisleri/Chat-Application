import React, { useState } from 'react';
import { LogIn, User, Hash } from 'lucide-react';

const Login = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [room, setRoom] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username && room) {
            onLogin(username, room);
        }
    };

    return (
        <div className="login-card glass-morphism">
            <div className="login-icon-wrapper">
                <LogIn size={32} color="white" />
            </div>
            <h1 className="login-title">Supersync</h1>
            <p className="login-subtitle">Connect and collaborate instantly</p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Username</label>
                    <div className="input-container">
                        <User className="input-icon" size={18} />
                        <input
                            type="text"
                            placeholder="e.g. alex_stone"
                            className="input-field"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">Room Name</label>
                    <div className="input-container">
                        <Hash className="input-icon" size={18} />
                        <input
                            type="text"
                            placeholder="e.g. general"
                            className="input-field"
                            value={room}
                            onChange={(e) => setRoom(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <button type="submit" className="button-primary">
                    Enter Chatroom
                </button>
            </form>
        </div>
    );
};

export default Login;
