import React, { useState, useEffect, useRef, FormEvent, ChangeEvent } from "react";
import axios from "axios";
import io, { Socket } from "socket.io-client";
import * as timeago from "timeago.js";

interface Room {
	_id: string;
	name: string;
	userCount?: number;
}

interface ChatMessage {
	username?: string;
	text: string;
	timestamp?: number;
	_id?: string;
	roomId?: string;
}



type ServerToClientEvents = {
	"message history": (msgs: ChatMessage[]) => void;
	"chat message": (msg: ChatMessage) => void;
	"show typing": (name: string) => void;
	"hide typing": () => void;
	"online count": (data: { room: string; count: number }) => void;
};

type ClientToServerEvents = {
	"chat message": (msg: { username: string; text: string; room: string; isAnonymous: boolean }) => void;
	"join room": (data: { username: string; room: string; isAnonymous: boolean }) => void;
	"leave room": (data: { username: string; room: string }) => void;
	typing: (data: { username: string; room: string }) => void;
	"stop typing": (data: { room: string }) => void;
};

// Enhanced socket configuration to handle CORS issues
const socket: Socket<ServerToClientEvents, ClientToServerEvents> = io("https://nirvaha-backend.onrender.com", {
	transports: ['polling'],
	upgrade: false,
	rememberUpgrade: false,
	timeout: 20000,
	forceNew: true,
	reconnection: true,
	reconnectionAttempts: 10,
	reconnectionDelay: 1000,
	reconnectionDelayMax: 5000,
	autoConnect: true,
	withCredentials: false,
	path: '/socket.io/',
	extraHeaders: {
		"Access-Control-Allow-Origin": "*",
		"Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
		"Access-Control-Allow-Headers": "Content-Type, Authorization"
	}
});

// Enhanced connection status hook
function useSocketStatus(socket: Socket<any, any>) {
	const [connected, setConnected] = useState(socket.connected);
	const [isConnecting, setIsConnecting] = useState(false);
	const [connectionError, setConnectionError] = useState<string | null>(null);

	useEffect(() => {
		const onConnect = () => {
			setConnected(true);
			setIsConnecting(false);
			setConnectionError(null);
		};
		
		const onDisconnect = (reason: string) => {
			setConnected(false);
			setIsConnecting(false);
			if (reason === 'io server disconnect') {
				setConnectionError('Server disconnected');
			} else if (reason === 'io client disconnect') {
				setConnectionError('Client disconnected');
			} else {
				setConnectionError('Connection lost');
			}
		};

		const onConnectError = (error: Error) => {
			setConnected(false);
			setIsConnecting(false);
			if (error.message.includes('CORS')) {
				setConnectionError('CORS policy blocked connection. Please check backend configuration.');
			} else if (error.message.includes('xhr poll error')) {
				setConnectionError('Network error. Please check your connection.');
			} else {
				setConnectionError(`Connection error: ${error.message}`);
			}
		};

		const onConnecting = () => {
			setIsConnecting(true);
			setConnectionError(null);
		};

		socket.on("connect", onConnect);
		socket.on("disconnect", onDisconnect);
		socket.on("connect_error", onConnectError);
		socket.on("connecting", onConnecting);

		return () => {
			socket.off("connect", onConnect);
			socket.off("disconnect", onDisconnect);
			socket.off("connect_error", onConnectError);
			socket.off("connecting", onConnecting);
		};
	}, [socket]);

	return { connected, isConnecting, connectionError };
}

export default function DiscussionRooms() {
	const { connected, isConnecting, connectionError } = useSocketStatus(socket);
	const [showSocketError, setShowSocketError] = useState(true);
	const [showNameDialog, setShowNameDialog] = useState(true);
	const [username, setUsername] = useState("");
	const [isAnonymous, setIsAnonymous] = useState(false);
	const [rooms, setRooms] = useState<Room[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

	// Chat state
	const [messages, setMessages] = useState<ChatMessage[]>([]);
	const [messageText, setMessageText] = useState<string>("");
	const [typingUser, setTypingUser] = useState<string>("");
	const [onlineCount, setOnlineCount] = useState<number>(0);

	const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
	const messagesEndRef = useRef<HTMLDivElement | null>(null);

	// Auto-scroll to bottom when new messages arrive
	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
	}, [messages]);

	useEffect(() => {
		if (!showNameDialog) {
			setLoading(true);
			axios
				.get<Room[]>("https://nirvaha-backend.onrender.com/api/rooms")
				.then((res) => setRooms(res.data))
				.catch(() => setError("Failed to load rooms."))
				.then(() => setLoading(false));
		}
	}, [showNameDialog]);

	// Enhanced chat socket logic
	useEffect(() => {
		if (!selectedRoom || !username) return;

		// Join room with anonymous status
		socket.emit("join room", { 
			username, 
			room: selectedRoom.name, 
			isAnonymous 
		});
		
		setMessages([]);

		// Set up all socket listeners
		socket.on("message history", msgs => {
			setMessages(msgs);
		});

		socket.on("chat message", msg => {
			setMessages(prev => [...prev, msg]);
			setTypingUser("");
		});

		socket.on("show typing", name => {
			if (name !== username) setTypingUser(name);
		});

		socket.on("hide typing", () => {
			setTypingUser("");
		});

		socket.on("online count", ({ room: r, count }) => {
			if (r === selectedRoom.name) setOnlineCount(count);
		});

		// Cleanup function
		return () => {
			socket.emit("leave room", { username, room: selectedRoom.name });
			socket.emit("stop typing", { room: selectedRoom.name });
			socket.off("message history");
			socket.off("chat message");
			socket.off("show typing");
			socket.off("hide typing");
			socket.off("online count");
		};
	}, [selectedRoom, username, isAnonymous]);

	const handleNameSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setShowNameDialog(false);
		if (!username.trim()) {
			setUsername("Anonymous");
			setIsAnonymous(true);
		} else {
			setIsAnonymous(false);
		}
	};



	const handleJoinRoom = (room: Room) => {
		setSelectedRoom(room);
		setMessages([]);
		setOnlineCount(0);
	};

	const handleLeaveRoom = () => {
		if (selectedRoom && username) {
			socket.emit("leave room", { username, room: selectedRoom.name });
		}
		setSelectedRoom(null);
		setMessages([]);
		setOnlineCount(0);
	};

	const handleSubmit = (e: FormEvent) => {
		e.preventDefault();
		if (messageText.trim() && selectedRoom && username) {
			socket.emit("chat message", { 
				username, 
				text: messageText, 
				room: selectedRoom.name,
				isAnonymous 
			});
			setMessageText("");
			socket.emit("stop typing", { room: selectedRoom.name });
		}
	};

	const handleTyping = (e: ChangeEvent<HTMLInputElement>) => {
		setMessageText(e.target.value);
		if (selectedRoom && username) {
			socket.emit("typing", { username, room: selectedRoom.name });
			if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
			typingTimeoutRef.current = setTimeout(() => {
				socket.emit("stop typing", { room: selectedRoom.name });
			}, 1500);
		}
	};

	const retryConnection = () => {
		socket.connect();
		setShowSocketError(true);
	};

	return (
		<div className="flex h-screen bg-gradient-to-br from-teal-100 via-white to-emerald-200 pt-24">
			{/* Enhanced Socket connection error toast */}
			{showNameDialog === false && (!connected || connectionError) && showSocketError && (
				<div className="fixed bottom-6 right-6 z-50 flex items-center gap-4 bg-red-600 text-white px-6 py-4 rounded-xl shadow-lg animate-fade-in max-w-md">
					<div className="flex-1">
						<div className="font-semibold mb-1">
							{isConnecting ? "Connecting..." : "Connection Error"}
						</div>
						<div className="text-sm opacity-90">
							{connectionError || "Not connected to chat server. Check backend and CORS settings."}
						</div>
					</div>
					<div className="flex flex-col gap-2">
						<button
							onClick={retryConnection}
							className="px-3 py-1 rounded bg-white/20 hover:bg-white/40 text-white font-bold text-sm transition-all"
						>
							Retry
						</button>
						<button
							onClick={() => setShowSocketError(false)}
							className="px-3 py-1 rounded bg-white/20 hover:bg-white/40 text-white font-bold text-lg transition-all"
							aria-label="Dismiss error"
						>
							×
						</button>
					</div>
				</div>
			)}

			{/* Name Dialog Modal */}
			{showNameDialog && (
				<div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30 w-full h-full transition-all">
					<form
						onSubmit={handleNameSubmit}
						className="bg-white/90 rounded-3xl shadow-2xl p-10 w-full max-w-sm flex flex-col items-center animate-fade-in border border-teal-100"
					>
						<h2 className="text-3xl font-extrabold mb-6 text-teal-700 text-center tracking-tight">Enter a Display Name</h2>
						<input
							className="w-full border border-teal-200 rounded-xl px-5 py-3 mb-6 text-lg focus:outline-none focus:ring-2 focus:ring-teal-400 bg-teal-50 placeholder:text-teal-300"
							placeholder="Anonymous"
							value={username}
							onChange={e => setUsername(e.target.value)}
							autoFocus
							maxLength={20}
						/>
						<button
							type="submit"
							className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-3 rounded-xl font-bold text-lg shadow hover:from-teal-700 hover:to-emerald-700 transition-all"
						>
							Continue
						</button>
					</form>
				</div>
			)}

			{/* Discord-like layout: sidebar and chat side by side */}
			<div className="flex flex-1 w-full h-full">
				{/* Sidebar: Room list */}
				<aside className="w-96 bg-white/95 border-r border-teal-100 flex flex-col p-8 shadow-2xl z-10 rounded-r-3xl mt-6 mb-6 ml-2">
					<h1 className="text-3xl font-extrabold text-teal-700 mb-8 text-center tracking-tight drop-shadow">Discussion Rooms</h1>
					<div className="flex-1 overflow-y-auto pr-2">
						{loading ? (
							<div className="text-center text-teal-400">Loading rooms...</div>
						) : error ? (
							<div className="text-center text-red-500">{error}</div>
						) : rooms.length === 0 ? (
							<div className="text-center text-gray-400">No rooms yet.</div>
						) : (
							<ul className="space-y-3">
								{rooms.map((room) => (
									<li key={room._id}>
										<button
											className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl bg-gradient-to-r from-teal-100 to-emerald-100 hover:from-teal-200 hover:to-emerald-200 text-left shadow group transition-all border border-transparent hover:border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-300 ${selectedRoom && selectedRoom._id === room._id ? 'ring-2 ring-teal-400' : ''}`}
											onClick={() => handleJoinRoom(room)}
										>
											<span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-teal-400 text-white font-bold text-2xl group-hover:bg-teal-600 transition-all shadow">
												{room.name[0]?.toUpperCase() || "?"}
											</span>
											<span className="font-semibold text-xl text-teal-900 group-hover:text-teal-700 transition-all">{room.name}</span>
										</button>
									</li>
								))}
							</ul>
						)}
					</div>

				</aside>

				{/* Main chat area */}
				<main className="flex-1 flex flex-col items-stretch justify-stretch p-6">
					{selectedRoom ? (
						<div className="w-full h-full flex rounded-3xl shadow-2xl bg-white/90 border border-teal-100 overflow-hidden">
							{/* Chat Messages */}
							<div className="flex-1 flex flex-col">
								<div className="p-6 border-b flex justify-between items-center bg-white/90 shadow-md rounded-t-3xl">
									<h2 className="text-2xl font-extrabold text-teal-700 tracking-tight drop-shadow">{selectedRoom.name}</h2>
									<div className="flex items-center gap-4">
										<span className="text-base text-teal-500 font-semibold bg-teal-100 px-3 py-1 rounded-full shadow">
											{typeof onlineCount === 'number' && onlineCount >= 0 ? onlineCount : '...'} online
										</span>
										<button
											onClick={handleLeaveRoom}
											className="text-sm text-red-500 hover:text-red-700 font-medium"
										>
											Leave Room
										</button>
									</div>
								</div>
								<div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-br from-teal-50 via-white to-emerald-50">
									{messages.map((msg, idx) => (
										<div
											key={idx}
											className={`flex ${msg.username === username ? "justify-end" : "justify-start"}`}
										>
											<div
												className={`max-w-md px-5 py-3 rounded-2xl shadow-md transition-all ${
													msg.username === username
														? "bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-br-none"
														: "bg-white text-teal-900 rounded-bl-none border border-teal-100"
												}`}
											>
												<div className="text-xs opacity-70 mb-1">
													{msg.username} • {timeago.format(msg.timestamp || Date.now())}
												</div>
												<div className="break-words whitespace-pre-wrap text-base">{msg.text}</div>
											</div>
										</div>
									))}
									{typingUser && (
										<div className="text-center text-teal-400 text-base animate-pulse">
											💬 {typingUser} is typing...
										</div>
									)}
									<div ref={messagesEndRef} />
								</div>
								<form onSubmit={handleSubmit} className="p-6 border-t flex gap-3 bg-white/90 rounded-b-3xl">
									<input
										type="text"
										autoComplete="off"
										placeholder="Type your message..."
										value={messageText}
										onChange={handleTyping}
										className="flex-1 border border-teal-200 rounded-xl px-5 py-3 text-base focus:outline-none focus:ring-2 focus:ring-teal-300 bg-teal-50 placeholder:text-teal-300"
									/>
									<button
										type="submit"
										className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white px-6 py-3 rounded-xl text-base font-bold shadow hover:from-teal-700 hover:to-emerald-700 transition-all"
									>
										Send
									</button>
								</form>
							</div>


						</div>
					) : (
						<div className="flex-1 flex items-center justify-center text-2xl text-gray-400 font-semibold">
							Select a room to join the discussion!
						</div>
					)}
				</main>
			</div>
		</div>
	);
}
