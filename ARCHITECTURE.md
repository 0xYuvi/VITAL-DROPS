# Vital Drops System Architecture

## Overview

Vital Drops is a comprehensive blood donation management system that combines frontend and backend components to create a complete solution for tracking blood packets from donation to usage.

## System Components

### 1. Frontend (Next.js Application)
Location: `/app` directory

The frontend is a Next.js 15 application with React 19 that provides:
- Role-based dashboards for donors, hospitals, and recipients
- Real-time UI updates
- 3D visualizations for blood packet tracking
- Mobile-responsive design

### 2. Backend (Node.js API Server)
Location: [/backend](file:///Users/yuvi/Downloads/vital-drops%203/backend/README.md) directory

The backend is a Node.js/Express server that provides:
- RESTful API endpoints
- Blockchain integration for NFT minting/burning
- IoT sensor data processing
- AI-powered demand forecasting
- Database management

## Communication Flow

```
Frontend (Next.js) ←→ Backend API (Express) ←→ Blockchain/IoT/AI Services
```

### Frontend to Backend Communication

The frontend communicates with the backend through RESTful API calls:

1. **Blood Packet Management**
   - Create new blood packets when donations are made
   - Retrieve blood packet information for tracking
   - Update blood packet status throughout the lifecycle

2. **IoT Integration**
   - Send sensor data from cold chain monitoring
   - Receive alerts for temperature/humidity breaches

3. **AI Services**
   - Request demand predictions for inventory planning
   - Get inventory optimization recommendations

4. **Blockchain Operations**
   - Mint NFTs for new blood packets
   - Update NFTs with telemetry data
   - Burn NFTs when blood packets are used

## Data Flow

### 1. Blood Packet Lifecycle

1. **Creation**: Donor registers → Frontend creates packet → Backend mints NFT
2. **Monitoring**: IoT sensors send data → Backend processes → Updates NFT
3. **Allocation**: AI matches donors/recipients → Frontend shows recommendations
4. **Usage**: Hospital confirms use → Backend burns NFT → Emits receipt

### 2. Data Storage

- **Frontend**: Component state, context providers
- **Backend**: MongoDB (via Mongoose models)
- **Blockchain**: NFT metadata and transaction history
- **IoT Data**: Time-series storage (off-chain with on-chain hashes)

## Development Setup

### Running the Full System

1. Start the backend server:
   ```bash
   npm run dev:backend
   ```

2. Start the frontend development server:
   ```bash
   npm run dev
   ```

### Environment Variables

#### Frontend (.env.local)
```
NEXT_PUBLIC_BACKEND_URL=http://localhost:3001
```

#### Backend (.env)
```
PORT=3001
MONGODB_URI=mongodb://localhost:27017/vitaldrops
```

## API Endpoints

### Backend API Routes

#### Blood Packets
- `GET /api/blood-packets` - Retrieve all blood packets
- `POST /api/blood-packets` - Create a new blood packet
- `PUT /api/blood-packets/:id` - Update a blood packet

#### IoT Sensors
- `POST /api/sensor-data` - Process sensor telemetry

#### AI Services
- `GET /api/demand-prediction/:bloodType` - Get demand forecast
- `POST /api/inventory-optimization` - Get inventory recommendations

#### Blockchain
- `POST /api/mint-nft` - Mint a new blood packet NFT

## Security Considerations

1. **Data Privacy**: Donor/recipient information is protected with hashes
2. **Zero-Knowledge Proofs**: Verification without exposing personal data
3. **JWT Authentication**: Secure API access
4. **Blockchain Transparency**: Immutable audit trail

## Future Enhancements

1. **Real-time Notifications**: WebSocket integration for live updates
2. **Mobile App**: React Native application for donors
3. **Advanced AI**: Machine learning models for better predictions
4. **Multi-chain Support**: Integration with multiple blockchain networks