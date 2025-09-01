import React, { useState, useEffect, useRef } from "react";
import { useSocket } from "../../hooks/useSocket";
import { useAuth } from "../../hooks/useAuth";
import { PaperAirplaneIcon } from "@heroicons/react/24/solid";
import { format } from "date-fns";

const ChatBox = ({ activityId, participants = [] }) => {
    const { messages, sendMessage, joinRoom, leaveRoom } = useSocket();
    const { user } = useAuth();
    const [message, setMessage] = useState("");
    const messagesEndRef = useRef(null);

    // Join room on mount
    useEffect(() => {
        if (activityId) joinRoom(activityId);
        return () => leaveRoom(activityId);
    }, [activityId]);

    // Scroll to bottom when messages update
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages[activityId]]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!message.trim()) return;
        sendMessage(activityId, message.trim());
        setMessage("");
    };

    return (
        <div className="flex flex-col h-96 bg-white border rounded-lg">
            <div className="flex items-center justify-between p-4 border-b bg-gray-50 rounded-t-lg">
                <h3 className="font-medium">Group Chat</h3>
                <div className="flex -space-x-2">
                    {participants.slice(0, 3).map((p) => (
                        <img
                            key={p._id}
                            className="h-6 w-6 rounded-full border-2 border-white object-cover"
                            src={p.profilePicURL || `https://ui-avatars.com/api/?name=${p.username}`}
                            alt={p.username}
                        />
                    ))}
                    {participants.length > 3 && (
                        <div className="h-6 w-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs text-gray-600">
                            +{participants.length - 3}
                        </div>
                    )}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                {(messages[activityId] || []).map((msg) => {
                    const isOwn = msg.sender._id === user?._id;
                    return (
                        <div key={msg.id} className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
                            <div className={`flex max-w-xs items-end space-x-2 ${isOwn ? "flex-row-reverse" : ""}`}>
                                {!isOwn && <img src={msg.sender.profilePicURL} className="h-6 w-6 rounded-full" />}
                                <div className={`px-3 py-2 rounded-2xl ${isOwn ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-900"}`}>
                                    {!isOwn && <p className="text-xs text-gray-500 mb-1">{msg.sender.username}</p>}
                                    <p className="text-sm">{msg.message}</p>
                                    <p className="text-xs mt-1 text-gray-400">{format(new Date(msg.timestamp), "HH:mm")}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="p-4 border-t flex gap-2">
                <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 input text-sm"
                />
                <button type="submit" className="btn btn-primary px-3" disabled={!message.trim()}>
                    <PaperAirplaneIcon className="h-4 w-4" />
                </button>
            </form>
        </div>
    );
};

export default ChatBox;
