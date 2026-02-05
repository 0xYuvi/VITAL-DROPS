# Vital Drops Backend

Backend API for the Vital Drops blood donation management system.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (optional, in-memory mode available)

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the root of the backend directory:

```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/vitaldrops  # Optional, for production
ALGORAND_MNEMONIC=your_algorand_mnemonic_here
JWT_SECRET=your_jwt_secret_here
```

### Running the Server

```bash
# Development
npm run dev

# Production
npm start
```

## 📡 API Endpoints

- `GET /api/health` - Health check
- `GET /api/blood-packets` - Get all blood packets
- `POST /api/blood-packets` - Create a new blood packet
- `PUT /api/blood-packets/:id` - Update a blood packet
- `POST /api/mint-nft` - Mint a new NFT for a blood packet
- Other endpoints available in the routes directory

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB (with in-memory fallback)
- Algorand SDK
- JWT for authentication