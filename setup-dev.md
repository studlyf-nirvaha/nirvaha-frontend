# Nirvaha Development Setup Guide

## Prerequisites

Before starting development, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community)
- **Git** - [Download here](https://git-scm.com/)

## Quick Start

### 1. Install Dependencies

```bash
# Install backend dependencies
cd Nirvaha-Backend
npm install

# Install frontend dependencies
cd ../frontend-nirvaha-main
npm install
```

### 2. Start MongoDB

**Windows:**
```bash
# Start MongoDB service
net start MongoDB
```

**macOS/Linux:**
```bash
# Start MongoDB
sudo systemctl start mongod
# or
mongod --dbpath /path/to/your/db
```

### 3. Start Backend Server

```bash
cd Nirvaha-Backend
npm run dev
```

The backend will start on `http://localhost:5000`

### 4. Start Frontend Server

```bash
cd frontend-nirvaha-main
npm run dev
```

The frontend will start on `http://localhost:5173`

## Environment Configuration

### Backend Environment Variables

Create a `.env` file in the `Nirvaha-Backend` directory:

```env
# Backend Environment Configuration
PORT=5000

# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/nirvaha

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Email Configuration (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Development Settings
NODE_ENV=development
```

### Frontend Configuration

The frontend is configured to automatically use local backend URLs in development mode. This is handled by the `BACKEND_CONFIG` in `src/config/backend.ts`.

## API Endpoints

### Health Check
- `GET /` - Backend status
- `GET /api/health` - Detailed health check

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Discussion Rooms
- `GET /api/rooms` - Get all rooms
- `POST /api/rooms` - Create new room

### Companions
- `GET /api/companions` - Get all companions
- `POST /api/companion-requests` - Submit companion request

### Products
- `GET /api/products` - Get all products

## Socket.IO Events

### Client to Server
- `join room` - Join a discussion room
- `chat message` - Send a message
- `typing` - User is typing
- `stop typing` - User stopped typing
- `leave room` - Leave a room

### Server to Client
- `message history` - Chat history for a room
- `chat message` - New message received
- `show typing` - Someone is typing
- `hide typing` - Typing indicator hidden
- `online count` - Updated online user count

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check the MONGO_URI in your .env file
   - Verify MongoDB is accessible on port 27017

2. **CORS Errors**
   - The backend is configured to allow localhost:5173, localhost:3000, and localhost:8080
   - Check the CORS configuration in `index.js`

3. **Socket.IO Connection Issues**
   - Ensure the backend is running on port 5000
   - Check browser console for connection errors
   - Verify the SOCKET_BASE_URL in frontend config

4. **Frontend Build Errors**
   - Run `npm install` to ensure all dependencies are installed
   - Check for TypeScript errors in the console
   - Verify all imports are correct

### Development Scripts

**Backend:**
```bash
npm run dev    # Start with nodemon (auto-restart)
npm start      # Start with node
```

**Frontend:**
```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run lint   # Run ESLint
```

## Database Models

### Room
- `_id`: ObjectId
- `name`: String (unique)

### Message
- `_id`: ObjectId
- `username`: String
- `text`: String
- `room`: String
- `timestamp`: Number

### User
- `_id`: ObjectId
- `email`: String (unique)
- `password`: String (hashed)
- `role`: String (user, doctor, hr)

### Companion
- `_id`: ObjectId
- `name`: String
- `email`: String
- `specialization`: String
- `description`: String

## Production Deployment

For production deployment:

1. Set `FORCE_LOCAL: false` in `src/config/backend.ts`
2. Update environment variables for production
3. Use production MongoDB URI
4. Set secure JWT secrets
5. Configure proper CORS origins

## Support

If you encounter any issues:

1. Check the browser console for errors
2. Check the backend terminal for server errors
3. Verify all services are running
4. Check network connectivity
5. Review the logs for detailed error messages
