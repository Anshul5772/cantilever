import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);
    const [connectedRooms, setConnectedRooms] = useState(new Set());
    const [messages, setMessages] = useState({});
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            const newSocket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
                auth: { userId: user._id }
            });

            newSocket.on('connect', () => console.log('Connected to chat server'));

            // Receive messages from server
            newSocket.on('receiveMessage', ({ roomId, message, sender, timestamp }) => {
                setMessages(prev => ({
                    ...prev,
                    [roomId]: [
                        ...(prev[roomId] || []),
                        { message, sender, timestamp, id: Date.now() }
                    ]
                }));
            });

            // User joined notifications
            newSocket.on('userJoined', ({ roomId, user }) => {
                setMessages(prev => ({
                    ...prev,
                    [roomId]: [
                        ...(prev[roomId] || []),
                        {
                            message: `${user.username} joined the chat`,
                            sender: { username: 'System' },
                            timestamp: new Date().toISOString(),
                            type: 'system',
                            id: Date.now()
                        }
                    ]
                }));
            });

            // User left notifications
            newSocket.on('userLeft', ({ roomId, user }) => {
                setMessages(prev => ({
                    ...prev,
                    [roomId]: [
                        ...(prev[roomId] || []),
                        {
                            message: `${user.username} left the chat`,
                            sender: { username: 'System' },
                            timestamp: new Date().toISOString(),
                            type: 'system',
                            id: Date.now()
                        }
                    ]
                }));
            });

            setSocket(newSocket);

            return () => newSocket.disconnect();
        }
    }, [user]);

    const joinRoom = (roomId) => {
        if (socket && !connectedRooms.has(roomId)) {
            socket.emit('joinRoom', roomId);
            setConnectedRooms(prev => new Set([...prev, roomId]));
        }
    };

    const leaveRoom = (roomId) => {
        if (socket && connectedRooms.has(roomId)) {
            socket.emit('leaveRoom', roomId);
            setConnectedRooms(prev => {
                const newSet = new Set(prev);
                newSet.delete(roomId);
                return newSet;
            });
        }
    };

    const sendMessage = (roomId, message) => {
        if (socket && user && message.trim()) {
            const newMsg = {
                message,
                sender: {
                    _id: user._id,
                    username: user.username,
                    profilePicURL: user.profilePicURL
                },
                timestamp: new Date().toISOString(),
                id: Date.now()
            };

            // Append locally immediately
            setMessages(prev => ({
                ...prev,
                [roomId]: [...(prev[roomId] || []), newMsg]
            }));

            // Emit to server
            socket.emit('sendMessage', {
                roomId,
                message,
                sender: newMsg.sender
            });
        }
    };

    const value = {
        socket,
        joinRoom,
        leaveRoom,
        sendMessage,
        messages,
        connectedRooms
    };

    return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export const useChat = () => {
    const context = useContext(ChatContext);
    if (!context) throw new Error('useChat must be used within a ChatProvider');
    return context;
};
