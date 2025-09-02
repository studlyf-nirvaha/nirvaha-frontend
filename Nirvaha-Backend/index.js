const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const socketIO = require('socket.io');
const http = require('http');

dotenv.config();

const { verifyToken, checkRole } = require("./middleware/authMiddleware");
const Message = require('./models/Message');
const Room = require('./models/Room');
const Enquiry = require('./models/Enquiry');
const doctorRoutes = require("./routes/doctorRoutes");
const companionRoutes = require("./routes/companionRoutes");
const hrRoutes = require('./routes/hrRoutes');




const app = express();
app.use(cors({
    origin: ["http://localhost:5173"],  // allow your frontend domain
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use(express.json());
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/uploads", express.static("uploads"));
app.use("/api/doctors", doctorRoutes);
app.use("/api/companions", companionRoutes);
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/companion-requests", require("./routes/companionRequestRoutes"));
app.use("/api/hr", hrRoutes);

// Enquiry API (must be after app is initialized)
app.post('/api/enquiry', async (req, res) => {
    try {
        const data = req.body;
        console.log('Received enquiry:', data);
        const enquiry = new Enquiry(data);
        await enquiry.save();
        res.status(201).json({ success: true });
    } catch (err) {
        console.error('Error saving enquiry:', err);
        res.status(500).json({ success: false, error: 'Failed to save enquiry' });
    }
});

// Dashboard routes
app.get("/api/dashboard/hr", verifyToken, checkRole(["hr"]), (req, res) => {
    res.json({ message: "Welcome to HR Dashboard", user: req.user });
});
app.get("/api/dashboard/doctor", verifyToken, checkRole(["doctor"]), (req, res) => {
    res.json({ message: "Welcome to Doctor Dashboard", user: req.user });
});

// DB connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("✅ MongoDB connected"))
    .catch(err => console.error("❌ MongoDB error:", err));

// Room APIs
app.get("/api/rooms", async (req, res) => {
    const rooms = await Room.find();
    res.json(rooms);
});
app.post("/api/rooms", async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) return res.status(400).json({ error: "Room name is required" });

        const existing = await Room.findOne({ name });
        if (existing) return res.status(400).json({ error: "Room already exists" });

        const room = new Room({ name });
        await room.save();

        const updatedRooms = await Room.find();
        io.emit("room list", updatedRooms);

        res.json(room);
    } catch (err) {
        console.error("Error creating room:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

app.get('/', (req, res) => {
    res.send('Backend is running');
});

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

const io = socketIO(server, {
    cors: { origin: ["https://nirvaha.org"], methods: ["GET", "POST"] }
});

const users = new Map();
const roomOnlineCounts = {}; // { roomName: count }

io.on('connection', async (socket) => {
    console.log("🔗 New client connected");

    // Send current rooms list on connect
    const allRooms = await Room.find();
    socket.emit("room list", allRooms);

    // Join a room
    socket.on('join room', async ({ username, room }) => {
        socket.join(room);
        users.set(socket.id, { username, room });

        if (!roomOnlineCounts[room]) {
            roomOnlineCounts[room] = 0;
        }
        roomOnlineCounts[room]++;

        io.to(room).emit("online count", { room, count: roomOnlineCounts[room] });

        // Send chat history
        const messages = await Message.find({ room }).sort({ timestamp: 1 });
        socket.emit('message history', messages);
    });

    // New message
    socket.on('chat message', async ({ username, text, room }) => {
        if (!room) return;
        const msg = new Message({
            username,
            text,
            room,
            timestamp: Date.now()
        });
        await msg.save();
        io.to(room).emit('chat message', msg);
    });

    // Typing events
    socket.on('typing', ({ username, room }) => {
        socket.broadcast.to(room).emit('show typing', username);
    });
    socket.on('stop typing', ({ room }) => {
        socket.broadcast.to(room).emit('hide typing');
    });

    // Disconnect
    socket.on('disconnect', () => {
        const user = users.get(socket.id);
        if (user) {
            const { room } = user;
            users.delete(socket.id);

            if (room && roomOnlineCounts[room]) {
                roomOnlineCounts[room]--;
                if (roomOnlineCounts[room] < 0) roomOnlineCounts[room] = 0;
                io.to(room).emit("online count", { room, count: roomOnlineCounts[room] });
            }
        }
    });
});

server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
