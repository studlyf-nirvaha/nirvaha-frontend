# Nirvaha Development Setup

## Quick Start (Recommended)

### Option 1: Using the Development Scripts
1. **Double-click `start-dev.bat`** (Windows Batch)
2. **OR** Right-click `start-dev.ps1` → "Run with PowerShell"

This will automatically start both backend and frontend servers.

### Option 2: Manual Setup

#### Backend Server
```bash
cd Nirvaha-Backend
npm install
npm run dev
```
Backend will run on: http://localhost:5000

#### Frontend Server
```bash
cd frontend-nirvaha-main
npm install
npm run dev
```
Frontend will run on: http://localhost:5173

## Configuration

### Backend Configuration
- **CORS**: Configured to allow localhost connections
- **Socket.IO**: Enabled for real-time chat functionality
- **Database**: MongoDB connection (configure in `.env` if needed)

### Frontend Configuration
- **Backend URL**: Automatically configured for local development
- **Socket Connection**: Points to local backend
- **API Calls**: All API calls use local backend

## Features Available Locally

### Discussion Rooms
- Real-time chat functionality
- Socket.IO connection to local backend
- Room creation and management

### Companion Management
- Add, edit, delete companions
- Review companion requests
- Full CRUD operations

### Marketplace
- Product management
- Shopping cart functionality
- Instagram integration

## Troubleshooting

### Connection Issues
1. **Check Backend**: Ensure backend is running on port 5000
2. **Check Frontend**: Ensure frontend is running on port 5173
3. **CORS Issues**: Backend CORS is configured for localhost
4. **Socket Connection**: Check browser console for WebSocket errors

### Common Ports
- **Backend**: 5000 (default)
- **Frontend**: 5173 (Vite default)
- **Database**: 27017 (MongoDB default)

### Environment Variables
Create `.env` file in `Nirvaha-Backend` if you need custom configuration:
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

## Switching to Production

To switch back to production URLs:
1. Edit `frontend-nirvaha-main/src/config/backend.ts`
2. Set `FORCE_LOCAL: false`
3. Restart the frontend server

## Development Tips

1. **Hot Reload**: Both servers support hot reload during development
2. **Console Logs**: Check browser console and terminal for debugging
3. **Network Tab**: Use browser dev tools to monitor API calls
4. **Socket Debug**: Socket.IO provides detailed connection logs
