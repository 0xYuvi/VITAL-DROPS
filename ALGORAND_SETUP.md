# Algorand Setup Guide for Vital Drops

This guide explains how to set up Algorand blockchain integration for the Vital Drops project.

## Prerequisites

1. Node.js (v14 or higher)
2. Python 3.6 or higher (for PyTeal smart contracts)
3. An Algorand account with TestNet ALGO

## Getting Started

### 1. Create an Algorand Account

1. Go to [Algorand Wallet](https://algorandwallet.com/) or use the [Algorand Mobile Wallet](https://algorandwallet.com/)
2. Create a new account on TestNet
3. Fund your account with TestNet ALGO from the [Algorand TestNet Faucet](https://bank.testnet.algorand.network/)

### 2. Get Your Account Mnemonic

You have several options to get a 25-word mnemonic:

**Option 1: Use an Algorand Wallet**
1. Use an official Algorand wallet like Algorand Wallet (mobile) or MyAlgo Wallet (web)
2. Create a new account on TestNet
3. Find the option to view your account backup phrase
4. Copy the 25-word mnemonic phrase
5. Keep this phrase secure and never share it

**Option 2: Generate a Development Mnemonic**
For development and testing purposes, you can generate a mnemonic using our helper script:

```bash
cd backend
npm run generate-mnemonic
```

This will generate a new Algorand account with a 25-word mnemonic that you can use for testing.

> **Warning**: Only use generated accounts for development/testing on TestNet. Never use them for real funds!

> **Note**: If you're using Exodus wallet which generates 12-word mnemonics, these are not compatible with Algorand. See [ALGORAND_WALLET_OPTIONS.md](ALGORAND_WALLET_OPTIONS.md) for information on how to obtain a 25-word mnemonic.

### 3. Configure Environment Variables

Update your `.env` file in the backend directory with your Algorand account information:

```env
# Blockchain Configuration
ALGOD_SERVER=https://testnet-api.algonode.cloud
ALGOD_PORT=443
ALGOD_TOKEN=
INDEXER_SERVER=https://testnet-idx.algonode.cloud
INDEXER_PORT=443
INDEXER_TOKEN=
ALGORAND_MNEMONIC=your_25_word_mnemonic_here_separated_by_spaces
ASSET_ID=0
```

### 4. Install Dependencies

```bash
cd backend
npm install algosdk
pip3 install pyteal
```

### 5. Compile Smart Contracts

```bash
npm run compile-contracts
```

### 6. Test the Integration

```bash
npm run test-algorand
```

## How It Works

### Blood Packet ASA (Algorand Standard Asset)

The system creates an ASA to represent blood packets on the Algorand blockchain:

- Each blood packet is represented as a unique ASA
- The ASA contains metadata about the blood packet
- Transactions are used to track the movement of blood packets

### Smart Contracts

The system uses PyTeal to create smart contracts that manage the blood packet lifecycle:

- Registration of new blood packets
- Transfer of blood packets between entities
- Marking blood packets as used or expired

### API Endpoints

The backend provides RESTful API endpoints for blockchain operations:

- `POST /api/blockchain/asa/create` - Create a new blood packet ASA
- `POST /api/blockchain/mint` - Mint a new blood packet
- `POST /api/blockchain/update-telemetry` - Update telemetry data
- `POST /api/blockchain/burn` - Burn a blood packet
- `GET /api/blockchain/history/:nftId` - Get blood packet history

## Development

### Smart Contract Development

Smart contracts are written in PyTeal and compiled to TEAL:

1. Modify `contracts/bloodPacketApproval.py`
2. Run `npm run compile-contracts`
3. The compiled TEAL files will be generated in the backend directory

### Testing

Run the Algorand integration tests:

```bash
npm run test-algorand
```

## Migration

To migrate existing blood packets to use Algorand:

```bash
npm run migrate-algorand
```

This will:
1. Connect to MongoDB
2. Find all blood packets without blockchain data
3. Mint each blood packet as an ASA on Algorand
4. Update the blood packet with the blockchain transaction data

## Verification

You can verify transactions on the Algorand TestNet using:
- [AlgoExplorer](https://testnet.algoexplorer.io/)
- [Algorand Block Explorer](https://algoexplorer.io/)

Simply search for the transaction ID to view the details.

## Troubleshooting

### Common Issues

1. **"Account not initialized" error**: Make sure you've set the `ALGORAND_MNEMONIC` in your `.env` file
2. **"Insufficient funds" error**: Make sure your account has TestNet ALGO (get from the faucet)
3. **Connection errors**: Check that the Algorand node URLs are correct

### Getting Help

If you encounter issues:
1. Check the Algorand [developer documentation](https://developer.algorand.org/)
2. Visit the [Algorand Discord](https://discord.com/invite/algorand)
3. Review the [Algorand GitHub repositories](https://github.com/algorand)

## Security

- Never share your mnemonic phrase
- Use TestNet for development and testing
- In production, use a dedicated account with limited permissions
- Store private keys securely using environment variables or secure key management systems