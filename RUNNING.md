# Running the Vital Drops System

This guide explains how to run both the frontend and backend components of the Vital Drops system.

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- MongoDB (for backend data storage)

## Setup Instructions

### 1. Frontend Setup

1. Navigate to the project root directory:
   ```bash
   cd vital-drops-3
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   
   Edit the `.env` file with your configuration.

## Running the System

### Option 1: Separate Terminal Windows

1. Start the backend server:
   ```bash
   # In the backend directory
   npm run dev
   ```
   
   The backend will start on port 3001 by default.

2. Start the frontend development server:
   ```bash
   # In the project root directory
   npm run dev
   ```
   
   The frontend will start on port 3000 by default.

### Option 2: Using Concurrently (Recommended)

1. Install concurrently in the project root:
   ```bash
   npm install --save-dev concurrently
   ```

2. Add scripts to the root `package.json`:
   ```json
   {
     "scripts": {
       "dev:full": "concurrently \"npm run dev\" \"npm run dev:backend\"",
       "dev:frontend": "next dev",
       "dev:backend": "cd backend && npm run dev"
     }
   }
   ```

3. Run both services simultaneously:
   ```bash
   npm run dev:full
   ```

## Accessing the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## Testing the Integration

1. Visit the frontend at http://localhost:3000
2. Use the Blood Packet Tracker component to create new blood packets
3. The data will be stored in the backend and retrieved from there

## Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_BACKEND_URL=http://localhost:3001
```

### Backend (.env)
```
PORT=3001
MONGODB_URI=mongodb://localhost:27017/vitaldrops
BLOCKCHAIN_RPC_URL=https://mainnet.infura.io/v3/YOUR_PROJECT_ID
JWT_SECRET=your_jwt_secret_here
```

## Troubleshooting

### Common Issues

1. **Port Conflicts**
   - Change the PORT in the backend `.env` file
   - Update `NEXT_PUBLIC_BACKEND_URL` in the frontend `.env.local` file

2. **MongoDB Connection Errors**
   - Ensure MongoDB is running
   - Check the `MONGODB_URI` in the backend `.env` file

3. **CORS Errors**
   - The backend is configured to allow CORS from the frontend
   - Check the `cors` middleware in `backend/server.js`

### Verifying the Setup

1. Check if the backend is running:
   ```bash
   curl http://localhost:3001
   ```
   
   You should receive a JSON response with service status.

2. Check if the frontend is running:
   Visit http://localhost:3000 in your browser

3. Test the API endpoints:
   ```bash
   curl http://localhost:3001/api/blood-packets
   ```

## Development Workflow

1. **Frontend Development**
   - Work in the `/app` directory for pages
   - Work in the `/components` directory for UI components
   - Use `/lib/api.js` for backend communication

2. **Backend Development**
   - Add new routes in `/backend/routes`
   - Implement business logic in `/backend/controllers`
   - Add new services in `/backend/services`
   - Define data models in `/backend/models`

3. **Testing**
   - Frontend components can be tested with Jest and React Testing Library
   - Backend endpoints can be tested with the tests in `/backend/tests`

## Next Steps

1. Implement database persistence with MongoDB
2. Integrate with a real blockchain network
3. Connect actual IoT sensors or simulate more realistic sensor data
4. Enhance the AI services with real machine learning models
5. Implement user authentication and authorization