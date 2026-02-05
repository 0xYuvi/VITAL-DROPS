# Vital Drops Backend

## Overview
This is the backend for the Vital Drops blood donation management system. It provides RESTful APIs for managing blood donations, hospitals, appointments, emergency requests, blockchain integration, IoT sensor monitoring, and AI-powered demand forecasting.

## Features
- User authentication and authorization
- Blood packet management with blockchain tracking
- Hospital management
- Appointment scheduling
- Emergency request handling
- IoT sensor data processing
- AI-powered demand forecasting
- **Algorand blockchain integration for blood packet traceability**

## Technology Stack
- Node.js with Express.js
- MongoDB with Mongoose
- **Algorand SDK for blockchain integration**
- Socket.IO for real-time communication
- JSON Web Tokens for authentication

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- **Algorand TestNet account with funds**

### Installation
1. Clone the repository
2. Navigate to the backend directory: `cd backend`
3. Install dependencies: `npm install`
4. **Install PyTeal for smart contract development: `pip3 install pyteal`**
5. Create a `.env` file based on `.env.example`
6. **Set up your Algorand account and update the environment variables**

### Environment Variables
Create a `.env` file with the following variables:

```env
# Server Configuration
PORT=3001

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/vitaldrops

# Blockchain Configuration
ALGOD_SERVER=https://testnet-api.algonode.cloud
ALGOD_PORT=443
ALGOD_TOKEN=
INDEXER_SERVER=https://testnet-idx.algonode.cloud
INDEXER_PORT=443
INDEXER_TOKEN=
ALGORAND_MNEMONIC=your 25-word algorand mnemonic here
ASSET_ID=0

# JWT Configuration
JWT_SECRET=your_jwt_secret_here

# IoT Configuration
IOT_GATEWAY_URL=http://localhost:3002
```

### **Algorand Setup**
1. Create an account on the Algorand TestNet
2. Get TestNet ALGO from the faucet
3. Generate a 25-word mnemonic for your account
4. Update the `ALGORAND_MNEMONIC` in your `.env` file

### **Smart Contracts**
The project includes PyTeal smart contracts for blood packet management:
- `contracts/bloodPacketApproval.py` - Approval program for blood packet lifecycle management
- `contracts/bloodPacketASA.json` - ASA configuration for blood packets

To compile the smart contracts:
```bash
npm run compile-contracts
```

### Running the Server
- Development mode: `npm run dev`
- Production mode: `npm start`

### API Documentation
The API is organized into the following routes:
- `/api/auth` - Authentication endpoints
- `/api/blood-packets` - Blood packet management
- `/api/hospitals` - Hospital management
- `/api/appointments` - Appointment scheduling
- `/api/emergency` - Emergency request handling
- `/api/blockchain` - **Algorand blockchain integration**
- `/api/iot` - IoT sensor data processing
- `/api/ai` - AI-powered demand forecasting

### **Blockchain Integration**
The system uses Algorand's blockchain technology to provide immutable tracking of blood packets:
- Each blood packet is represented as an ASA (Algorand Standard Asset)
- Transactions are recorded on the Algorand TestNet
- Smart contracts manage the blood packet lifecycle
- All transactions are publicly verifiable

### Testing
Run tests with: `npm test`

### Contributing
Contributions are welcome! Please read our contributing guidelines before submitting pull requests.

### License
This project is licensed under the MIT License.