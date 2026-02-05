# Blockchain Implementation Guide for Vital Drops
## Working with Algorand from the Terminal

This guide explains how to implement and interact with the Algorand blockchain functionality for the Vital Drops project directly from the terminal.

## Prerequisites

1. Node.js installed on your system
2. The Vital Drops project codebase
3. Terminal/command line access

## Step 1: Setting Up Your Environment

### 1.1 Navigate to the Backend Directory
```bash
cd /Users/yuvi/Downloads/vital-drops\ 3/backend
```

### 1.2 Install Dependencies
```bash
npm install
```

### 1.3 Generate a Development Mnemonic
For development and testing purposes, generate a new Algorand account:
```bash
npm run generate-mnemonic
```

This will output:
- An Algorand address
- A 25-word mnemonic

⚠️ **IMPORTANT**: This mnemonic is for DEVELOPMENT/TESTING purposes only!
⚠️ **DO NOT** use this account for production or store real funds!
⚠️ **Keep your mnemonic secure and never share it!**

### 1.4 Configure Environment Variables
Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

Edit the `.env` file and add your generated mnemonic:
```bash
nano .env
```

Update the `ALGORAND_MNEMONIC` line with your generated mnemonic.

## Step 2: Testing Blockchain Integration

### 2.1 Run the Algorand Integration Test
The project includes a comprehensive test script that demonstrates all blockchain functionality:
```bash
npm run test-algorand
```

This script will:
1. Initialize the blockchain service
2. Mint a new blood packet NFT
3. Update the NFT with telemetry data
4. Burn the blood packet NFT
5. Retrieve transaction history

### 2.2 Understanding the Test Output
The test will show:
- Connection to Algorand TestNet
- Asset creation (minting) process
- Transaction IDs for each operation
- Confirmation of successful operations

## Step 3: Manual Blockchain Operations

### 3.1 Minting a Blood Packet NFT
To manually mint a blood packet NFT, you can create a simple script or use the Node.js REPL:

```bash
node
```

Then in the Node.js REPL:
```javascript
const BlockchainService = require('./services/blockchainService');

async function mintBloodPacket() {
  const blockchainService = new BlockchainService();
  await blockchainService.initialize();
  
  const bloodPacketData = {
    donorId: "DONOR_001",
    bloodType: "O+",
    collectionDate: new Date().toISOString(),
    expiryDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000).toISOString(),
    hospitalId: "HOSPITAL_001",
    status: "available"
  };
  
  const result = await blockchainService.mintBloodPacket(bloodPacketData);
  console.log('Minted blood packet:', result);
}

mintBloodPacket().then(() => process.exit(0));
```

### 3.2 Updating Telemetry Data
To update telemetry data for an existing blood packet NFT:

```javascript
const BlockchainService = require('./services/blockchainService');

async function updateTelemetry() {
  const blockchainService = new BlockchainService();
  await blockchainService.initialize();
  
  const telemetryData = {
    temperature: 4.2,
    humidity: 45,
    location: "Storage Unit A",
    timestamp: new Date().toISOString()
  };
  
  // Replace 'BP_123456' with the actual NFT ID
  const result = await blockchainService.updateNFTTelemetry('BP_123456', telemetryData);
  console.log('Updated telemetry:', result);
}

updateTelemetry().then(() => process.exit(0));
```

### 3.3 Burning a Blood Packet NFT
To burn (invalidate) a blood packet NFT:

```javascript
const BlockchainService = require('./services/blockchainService');

async function burnBloodPacket() {
  const blockchainService = new BlockchainService();
  await blockchainService.initialize();
  
  // Replace 'BP_123456' with the actual NFT ID
  const result = await blockchainService.burnBloodPacketNFT('BP_123456');
  console.log('Burned blood packet:', result);
}

burnBloodPacket().then(() => process.exit(0));
```

## Step 4: Checking Transaction History

To retrieve the transaction history for a blood packet NFT:

```javascript
const BlockchainService = require('./services/blockchainService');

async function getHistory() {
  const blockchainService = new BlockchainService();
  await blockchainService.initialize();
  
  // Replace 'BP_123456' with the actual NFT ID
  const result = await blockchainService.getBloodPacketHistory('BP_123456');
  console.log('Transaction history:', result);
}

getHistory().then(() => process.exit(0));
```

## Step 5: Using the Blockchain API

The project also exposes blockchain functionality through REST API endpoints:

### 5.1 Start the Backend Server
```bash
npm run dev
```

### 5.2 API Endpoints
- `POST /api/blockchain/mint` - Mint a new blood packet NFT
- `PUT /api/blockchain/update/:nftId` - Update telemetry data
- `DELETE /api/blockchain/burn/:nftId` - Burn a blood packet NFT
- `GET /api/blockchain/history/:nftId` - Get transaction history

### 5.3 Example API Calls
Using curl to interact with the API:

```bash
# Mint a new blood packet
curl -X POST http://localhost:3001/api/blockchain/mint \
  -H "Content-Type: application/json" \
  -d '{
    "donorId": "DONOR_001",
    "bloodType": "O+",
    "collectionDate": "2025-11-06T10:00:00Z",
    "expiryDate": "2025-12-18T10:00:00Z",
    "hospitalId": "HOSPITAL_001",
    "status": "available"
  }'

# Update telemetry data
curl -X PUT http://localhost:3001/api/blockchain/update/BP_123456 \
  -H "Content-Type: application/json" \
  -d '{
    "temperature": 4.2,
    "humidity": 45,
    "location": "Storage Unit A"
  }'

# Burn a blood packet
curl -X DELETE http://localhost:3001/api/blockchain/burn/BP_123456

# Get transaction history
curl -X GET http://localhost:3001/api/blockchain/history/BP_123456
```

## Step 6: Troubleshooting

### 6.1 Common Issues

1. **"Account not initialized" error**
   - Ensure your `.env` file contains a valid `ALGORAND_MNEMONIC`
   - Check that the mnemonic is properly formatted (25 words separated by spaces)

2. **Network connection errors**
   - Verify internet connectivity
   - Check that the Algorand TestNet endpoints are accessible
   - Ensure firewall settings allow outbound connections

3. **Insufficient funds**
   - Algorand TestNet accounts need ALGO tokens for transactions
   - Visit the Algorand TestNet faucet to get tokens: https://bank.testnet.algorand.network/

### 6.2 Debugging Scripts
The project includes several debugging scripts:

```bash
# Test basic Algorand connection
node debugAlgosdkExample.js

# Test account initialization
node debugAccount.js

# Test ASA creation
node debugASA.js

# Test transaction confirmation
node debugConfirmation.js
```

## Step 7: Advanced Operations

### 7.1 Creating a Custom ASA
To create a custom Algorand Standard Asset (ASA) for blood packets:

```bash
node scripts/compileContracts.js
```

### 7.2 Migrating to Algorand
To run the full migration process:

```bash
npm run migrate-algorand
```

## Security Considerations

1. **Never use development mnemonics in production**
2. **Keep your `.env` file secure and never commit it to version control**
3. **Use different accounts for development, testing, and production**
4. **Regularly rotate keys and monitor account activity**

## Next Steps

1. Experiment with the test scripts to understand the blockchain integration
2. Integrate blockchain functionality with the main application
3. Explore advanced features like smart contracts with PyTeal
4. Test with multiple accounts to simulate real-world scenarios

For more detailed information about the blockchain implementation, refer to:
- `services/blockchainService.js` - Main blockchain service implementation
- `scripts/testAlgorand.js` - Comprehensive test script
- `controllers/blockchainController.js` - API controller for blockchain operations
- `routes/blockchain.js` - API routes for blockchain functionality