# Vital Drops - Blood Donation Management System

## Project Overview

Vital Drops is a revolutionary blood donation management system that combines traditional healthcare management with cutting-edge blockchain technology. The platform enables secure tracking of blood packets through NFTs on the Algorand blockchain, ensuring transparency and traceability throughout the donation lifecycle.

## Key Feature: NFT Creation for Blood Packets

The standout feature of Vital Drops is its **NFT Creation System** for blood packets. Each blood packet is minted as a unique NFT on the Algorand blockchain, providing:

- ✅ **Immutable Tracking**: Complete traceability from donation to utilization
- ✅ **Real-time Monitoring**: Temperature and condition telemetry updates
- ✅ **Transparent History**: All transfers and status changes recorded on blockchain
- ✅ **Verification**: Authenticity guaranteed through blockchain proof
- ✅ **Digital Ownership**: Clear chain of custody management

### How NFT Creation Works

1. **Blood Packet Registration**: Hospitals register new blood packets with donor information
2. **Metadata Generation**: Rich metadata including blood type, collection date, expiry, and more
3. **Blockchain Minting**: NFT is minted as an Algorand Standard Asset (ASA)
4. **IPFS Storage**: Metadata stored on decentralized IPFS network
5. **Gallery Display**: NFTs appear in the gallery with full blockchain integration

## Running the Application

### Prerequisites
- Node.js v18+
- npm or yarn

### Installation Steps

1. **Install Dependencies**:
   ```bash
   # Install frontend dependencies
   npm install --legacy-peer-deps
   
   # Install backend dependencies
   cd backend && npm install
   ```

2. **Start the Backend**:
   ```bash
   cd backend && npm run dev
   ```
   The backend will start on `http://localhost:3001`

3. **Start the Frontend**:
   ```bash
   npm run dev
   ```
   The frontend will start on `http://localhost:3000`

### Accessing the NFT Creation Feature

1. Navigate to the application at `http://localhost:3000`
2. Log in to the hospital dashboard
3. Go to **"Create Blood Packet NFT"** section
4. Fill in blood packet details:
   - Donor ID
   - Blood Type
   - Collection & Expiry Dates
   - Hospital Information
   - Optional Image URL
5. Click **"Create Blood Packet NFT"** to mint on the Algorand TestNet
6. View your NFT in the **"NFT Gallery"**

### NFT Feature Highlights

- **Blockchain Network**: Algorand TestNet
- **Asset Type**: Algorand Standard Asset (ASA) - NFT compliant
- **Transaction Fee**: 0.001 ALGO
- **Confirmation Time**: ~4.5 seconds
- **IPFS Integration**: Decentralized metadata storage
- **AlgoExplorer Links**: Direct blockchain verification
- **Telemetry Updates**: Real-time condition monitoring
- **Complete History**: Full transaction timeline

### API Endpoints for NFT Operations

- `POST /api/blockchain/mint` - Mint a new blood packet NFT
- `PUT /api/blockchain/update-telemetry` - Update telemetry data
- `POST /api/blockchain/burn` - Mark NFT as used/expired
- `GET /api/blockchain/history/:nftId` - Get transaction history
- `GET /api/nfts` - Retrieve all blood packet NFTs

## Technology Stack

- **Frontend**: Next.js 15, React, TypeScript
- **Backend**: Node.js, Express
- **Blockchain**: Algorand (via AlgoSDK)
- **Database**: MongoDB
- **Styling**: Tailwind CSS, Radix UI
- **Storage**: IPFS via Pinata
- **Architecture**: Microservices with API layer

## Special Features

- **IoT Integration**: Real-time telemetry monitoring
- **AI Analytics**: Predictive demand forecasting
- **Emergency Alerts**: Critical shortage notifications
- **Community Engagement**: Donor social features
- **Comprehensive Dashboard**: Hospital and donor views

## Project Files

Key files for the NFT creation feature:
- `app/dashboard/hospital/create-nft/page.tsx` - NFT creation UI
- `app/dashboard/hospital/nft-gallery/page.tsx` - NFT gallery display
- `backend/services/blockchainService.js` - Core blockchain operations
- `backend/controllers/blockchainController.js` - API endpoints
- `lib/blockchain.js` - Frontend blockchain utilities
- `backend/utils/nftImageHelper.js` - NFT metadata handling

## Getting Started with NFT Creation

The NFT creation feature is prominently featured in the hospital dashboard. Simply navigate to "Create Blood Packet NFT" and follow the intuitive form to mint your first blood packet NFT on the Algorand blockchain!