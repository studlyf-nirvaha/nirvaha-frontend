import React, { useState, useEffect, useRef, FormEvent, ChangeEvent } from "react";
import io, { Socket } from "socket.io-client";
import * as timeago from "timeago.js";
import axios from "axios";
import { ArrowLeft, User, Send, X } from "lucide-react";
import "./style.css";

interface ChatMessage {
  username?: string;
  text: string;
  timestamp?: number;
}

interface Room {
  _id: string;
  name: string;
}

type ServerToClientEvents = {
  "message history": (msgs: ChatMessage[]) => void;
  "chat message": (msg: ChatMessage) => void;
  "show typing": (name: string) => void;
  "hide typing": () => void;
  "room list": (rooms: Room[]) => void;
  "online count": (data: { room: string; count: number }) => void;
  "all online counts": (data: { [key: string]: number }) => void;
};

type ClientToServerEvents = {
  "chat message": (msg: { username: string; text: string; room: string }) => void;
  "join room": (data: { username: string; room: string }) => void;
  "leave room": (data: { username: string; room: string }) => void;
  typing: (data: { username: string; room: string }) => void;
  "stop typing": (data: { room: string }) => void;
};

const socket: Socket<ServerToClientEvents, ClientToServerEvents> = io("https://nirvaha-backend.onrender.com");

export default function ChatApp() {
  const [username, setUsername] = useState<string>("");
  const [showUsernameModal, setShowUsernameModal] = useState<boolean>(true);
  const [tempUsername, setTempUsername] = useState<string>("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [messageText, setMessageText] = useState<string>("");
  const [typingUser, setTypingUser] = useState<string>("");
  const [rooms, setRooms] = useState<Room[]>([]);
  const [currentRoom, setCurrentRoom] = useState<string>("");
  const [newRoomName, setNewRoomName] = useState<string>("");
  const [inRoom, setInRoom] = useState<boolean>(false);
  const [onlineCounts, setOnlineCounts] = useState<{ [key: string]: number }>({});

  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const chatContainerRef = useRef<HTMLDivElement | null>(null);

  const handleCreateRoom = async () => {
    if (!newRoomName.trim()) return;
    try {
      await axios.post("https://nirvaha-backend.onrender.com/api/rooms", { name: newRoomName });
      setNewRoomName("");
    } catch (error) {
      console.error("Error creating room:", error);
    }
  };

  useEffect(() => {
    const savedUsername = localStorage.getItem("chatUsername");
    if (savedUsername) {
      setUsername(savedUsername);
      setShowUsernameModal(false);
    } else {
      setShowUsernameModal(true);
    }

    const fetchRooms = async () => {
      try {
        const res = await axios.get<Room[]>("https://nirvaha-backend.onrender.com/api/rooms");
        setRooms(res.data);
      } catch (error) {
        console.error("Error fetching rooms:", error);
      }
    };
    fetchRooms();

    socket.on("room list", updatedRooms => setRooms(updatedRooms));
    socket.on("all online counts", counts => setOnlineCounts(counts));
    socket.on("message history", msgs => setMessages(msgs));
    socket.on("chat message", msg => {
      setMessages(prev => [...prev, msg]);
      setTypingUser("");
    });
    socket.on("show typing", name => {
      if (name !== localStorage.getItem("chatUsername")) setTypingUser(name);
    });
    socket.on("hide typing", () => setTypingUser(""));

    return () => {
      socket.off();
    };
  }, []);

  useEffect(() => {
    if (chatContainerRef.current && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        behavior: "smooth",
        block: "end",
        inline: "nearest",
      });
    }
  }, [messages, typingUser]);

  const handleUsernameSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (tempUsername.trim()) {
      localStorage.setItem("chatUsername", tempUsername.trim());
      setUsername(tempUsername.trim());
      setShowUsernameModal(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (messageText.trim()) {
      socket.emit("chat message", { username, text: messageText, room: currentRoom });
      setMessageText("");
      socket.emit("stop typing", { room: currentRoom });
    }
  };

  const handleTyping = (e: ChangeEvent<HTMLInputElement>) => {
    setMessageText(e.target.value);
    if (!typingUser) {
      socket.emit("typing", { username, room: currentRoom });
    }
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stop typing", { room: currentRoom });
    }, 1500);
  };

  const handleRoomSelect = (roomName: string) => {
    if (currentRoom) {
      socket.emit("leave room", { username, room: currentRoom });
    }
    setCurrentRoom(roomName);
    setMessages([]);
    socket.emit("join room", { username, room: roomName });
    setInRoom(true);
  };

  const handleLeaveRoom = () => {
    if (currentRoom) {
      socket.emit("leave room", { username, room: currentRoom });
    }
    setCurrentRoom("");
    setInRoom(false);
    setMessages([]);
  };

  const handleGoBack = () => {
    handleLeaveRoom();
  };

  if (showUsernameModal) {
    return (
      <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50">
        <div className="bg-white p-8 rounded-lg shadow-xl max-w-sm w-full mx-4">
          <h2 className="text-xl font-bold mb-4">Enter Your Name</h2>
          <form onSubmit={handleUsernameSubmit}>
            <input
              type="text"
              className="w-full border rounded-lg px-4 py-2 mb-4 focus:ring-2 focus:ring-blue-500"
              placeholder="Your Name"
              value={tempUsername}
              onChange={(e) => setTempUsername(e.target.value)}
              required
            />
            <button
              type="submit"
              className="w-full bg-blue-500 text-white rounded-lg px-4 py-2 font-semibold hover:bg-blue-600 transition-colors"
              disabled={!tempUsername.trim()}
            >
              Start Chatting
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50">
      {!inRoom ? (
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          <div className="mb-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Discussion Rooms</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join conversations with like-minded people in our community spaces
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {rooms.map(r => (
              <div
                key={r._id}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border border-white/20 hover:bg-white/90 group"
                onClick={() => handleRoomSelect(r.name)}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">{r.name.charAt(0).toUpperCase()}</span>
                  </div>
                  <div className="text-sm text-gray-500 flex items-center">
                    <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-1 animate-pulse"></span>
                    <span className="font-medium text-green-600">{onlineCounts[r.name] || 0} online</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-teal-600 transition-colors">
                  {r.name}
                </h3>
                <p className="text-gray-600 text-sm">Join the conversation</p>
              </div>
            ))}
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 border border-white/20 max-w-md mx-auto">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Create New Room</h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="Room name..."
                value={newRoomName}
                onChange={e => setNewRoomName(e.target.value)}
                className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white/90"
              />
              <button
                onClick={handleCreateRoom}
                className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white px-6 py-2.5 rounded-lg font-medium hover:from-teal-700 hover:to-emerald-700 transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap"
              >
                Create Room
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex h-screen">
          {/* Left Sidebar */}
          <div className="hidden sm:flex flex-col w-64 bg-white/80 backdrop-blur-sm text-gray-800 flex-shrink-0 border-r border-gray-200/50 p-4 rounded-r-xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Discussion Rooms</h2>
            <div className="overflow-y-auto flex-1 space-y-2">
              {rooms.map(r => (
                <div
                  key={r._id}
                  className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors duration-200 ${
                    currentRoom === r.name
                      ? "bg-blue-100 border border-blue-300 text-blue-800 font-semibold"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                  onClick={() => handleRoomSelect(r.name)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                      {r.name.charAt(0).toUpperCase()}
                    </div>
                    <span>{r.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-green-500">
                    {onlineCounts[r.name] || 0}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Main Chat Interface with Fixed Header and Input */}
          <div className="flex-1 flex flex-col h-full bg-white rounded-l-xl shadow-lg">
            {/* Header */}
            <div className="bg-white/95 backdrop-blur-sm border-b border-gray-200/50 shadow-sm flex-shrink-0 z-10 p-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-blue-600">Nirvaha</span>
                </div>
                <div className="flex items-center gap-2 bg-blue-100 px-3 py-1.5 rounded-full">
                  <span className="inline-block w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                  <span className="text-sm font-medium text-blue-700">
                    {onlineCounts[currentRoom] || 0} online
                  </span>
                </div>
              </div>
            </div>

            {/* Chat Messages Container (now correctly scrollable) */}
            <div
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto p-4"
            >
              <div className="space-y-4">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.username === username ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`px-4 py-3 rounded-2xl shadow-md max-w-[85%] sm:max-w-[70%] ${
                        msg.username === username
                          ? "bg-gradient-to-br from-blue-500 to-purple-500 text-white rounded-br-none"
                          : "bg-white text-gray-800 rounded-bl-none border border-gray-200"
                      }`}
                    >
                      <div className={`text-xs mb-1 ${msg.username === username ? 'text-blue-100' : 'text-gray-500'}`}>
                        {msg.username} • {timeago.format(msg.timestamp || Date.now())}
                      </div>
                      <div className="text-sm leading-relaxed">{msg.text}</div>
                    </div>
                  </div>
                ))}
                {typingUser && (
                  <div className="flex justify-start animate-pulse">
                    <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-2xl">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                      <span className="text-sm text-gray-600">{typingUser} is typing...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} className="h-1" />
              </div>
            </div>

            {/* Message Input (now fixed at the bottom) */}
            <div className="bg-white/95 backdrop-blur-sm border-t border-gray-200/50 shadow-lg flex-shrink-0 p-4">
              <div className="flex gap-3">
                <input
                  type="text"
                  autoComplete="off"
                  placeholder="Type your message..."
                  value={messageText}
                  onChange={handleTyping}
                  className="flex-1 border border-gray-300 rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm"
                />
                <button
                  type="submit"
                  onClick={handleSubmit}
                  disabled={!messageText.trim()}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-full font-medium hover:from-blue-600 hover:to-purple-600 transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}