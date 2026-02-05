# Quick Start: Blockchain Implementation from Terminal

This guide provides a quick way to implement and test the blockchain functionality for the Vital Drops project directly from your terminal.

## Prerequisites

1. Terminal/command line access
2. Node.js installed
3. The Vital Drops project codebase

## Quick Setup & Demo

### 1. Navigate to the Backend Directory
```bash
cd /Users/yuvi/Downloads/vital-drops\ 3/backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Generate a Development Account
```bash
npm run generate-mnemonic
```

⚠️ **IMPORTANT**: This generates a development account for TESTING purposes only!

### 4. Configure Environment
Create a `.env` file from the example:
```bash
cp .env.example .env
```

Edit `.env` and replace the `ALGORAND_MNEMONIC` value with the one generated in step 3.

### 5. Run the Blockchain Demo
```bash
npm run demo-blockchain
```

This will:
- Initialize the blockchain service
- Mint a new blood packet NFT
- Update it with telemetry data
- Retrieve transaction history
- Display results

## Alternative: Manual Testing

You can also run individual blockchain operations manually:

### Test Algorand Integration
```bash
npm run test-algorand
```

### Compile Smart Contracts
```bash
npm run compile-contracts
```

### Run Migration Scripts
```bash
npm run migrate-algorand
```

## Need TestNet ALGO Tokens?

If you get "insufficient funds" errors, visit the Algorand TestNet faucet:
https://bank.testnet.algorand.network/

## Troubleshooting

### Common Issues

1. **"Account not initialized"**
   - Check that your `.env` file contains a valid `ALGORAND_MNEMONIC`
   - Ensure there are no extra spaces or missing words in the mnemonic

2. **Network Connection Errors**
   - Verify internet connectivity
   - Check that Algorand TestNet endpoints are accessible

3. **Permission Errors**
   - Ensure you have write permissions in the project directory
   - Run commands with appropriate privileges

## For More Detailed Instructions

See the full guide at: `BLOCKCHAIN_TERMINAL_GUIDE.md`

## Next Steps

1. Integrate blockchain functionality with the web application
2. Explore advanced features like custom smart contracts
3. Test with multiple accounts to simulate real-world scenarios