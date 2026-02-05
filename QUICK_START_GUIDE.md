# Vital Drops - Quick Start Guide

## 🚀 Project Overview

Vital Drops is a revolutionary blood donation management system that leverages blockchain technology to create NFTs for blood packets, ensuring complete traceability and transparency in the blood supply chain.

## 🔥 Highlighted Feature: NFT Creation for Blood Packets

The standout feature of Vital Drops is its **NFT Creation System**. Each blood packet is minted as a unique NFT on the Algorand blockchain, providing:

- ✅ **Immutable Tracking**: Complete traceability from donation to utilization
- ✅ **Real-time Monitoring**: Temperature and condition telemetry updates  
- ✅ **Transparent History**: All transfers and status changes recorded on blockchain
- ✅ **Verification**: Authenticity guaranteed through blockchain proof
- ✅ **Digital Ownership**: Clear chain of custody management

## 🏃‍♂️ Quick Start Instructions

### Step 1: Launch the Applications
Both applications are already running:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:3001

### Step 2: Access the Hospital Dashboard
1. Go to: http://localhost:3000
2. Click on the **"Hospital"** button on the welcome screen
3. You can use dummy credentials to login (the system simulates authentication)
4. You'll be redirected to the hospital dashboard

### Step 3: Create Your First Blood Packet NFT
1. On the hospital dashboard, you'll see a prominent **"Create NFT"** button - click it!
2. Alternatively, use the sidebar navigation and click **"Create NFT"**
3. Fill in the blood packet details:
   - Donor ID
   - Blood Type (A+, A-, B+, B-, AB+, AB-, O+, O-)
   - Collection & Expiry Dates
   - Hospital ID
   - Optional: Add an image URL for visual representation
4. Click **"Create Blood Packet NFT"** to mint on the Algorand TestNet
5. View your NFT details and transaction information

### Step 4: View Your NFTs
- Visit the **NFT Gallery** to see all created blood packet NFTs
- Access via sidebar or direct link: `/dashboard/hospital/nft-gallery`

## 🎯 NFT Creation Feature Benefits

- **Blockchain Network**: Algorand TestNet
- **Asset Type**: Algorand Standard Asset (ASA) - NFT compliant
- **Transaction Fee**: 0.001 ALGO
- **Confirmation Time**: ~4.5 seconds
- **IPFS Integration**: Decentralized metadata storage
- **AlgoExplorer Links**: Direct blockchain verification
- **Complete History**: Full transaction timeline

## 🛠️ Technical Architecture

- **Frontend**: Next.js 15, React, TypeScript
- **Backend**: Node.js, Express
- **Blockchain**: Algorand (via AlgoSDK)
- **Database**: MongoDB
- **Styling**: Tailwind CSS, Radix UI
- **Storage**: IPFS via Pinata

## 📋 Key Pages for NFT Creation

- **Create NFT Page**: `/dashboard/hospital/create-nft`
- **NFT Gallery**: `/dashboard/hospital/nft-gallery`
- **Blockchain Verification**: `/dashboard/hospital/blockchain`

## 💡 Pro Tips

1. **Start with Hospital Login**: The NFT creation feature is available only for hospital users
2. **Check the Sidebar**: Updated with "Create NFT" and "NFT Gallery" links
3. **View on AlgoExplorer**: Each created NFT provides a direct link to view on the blockchain
4. **Test Different Blood Types**: Try creating NFTs for different blood types to see the variety

## 🌟 Why This Matters

The NFT creation feature transforms blood packet tracking by creating an immutable, transparent record of each blood unit from donation to utilization. This ensures safety, reduces waste, and provides complete traceability in the blood supply chain.

---

**Ready to revolutionize blood donation management? Head to http://localhost:3000 and start creating blood packet NFTs!**