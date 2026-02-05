# Algorand Wallet Options for 25-Word Mnemonics

Since Exodus uses 12-word mnemonics which are not compatible with Algorand, you'll need to use one of these Algorand-compatible wallets:

## Official Algorand Wallets

### 1. Algorand Wallet (Mobile)
- Available on iOS and Android
- Generates 25-word mnemonics by default
- Official wallet from Algorand Foundation
- Download from App Store or Google Play Store

### 2. MyAlgo Wallet
- Web-based wallet
- Generates 25-word mnemonics
- Accessible from any browser
- Visit https://wallet.myalgo.com/

## Developer Tools

### 3. algosdk CLI Tool
Generate a 25-word mnemonic using the Algorand JavaScript SDK:

```bash
# Install algosdk globally
npm install -g algosdk

# Create a simple script to generate a mnemonic
echo "
const algosdk = require('algosdk');
const account = algosdk.generateAccount();
const mnemonic = algosdk.secretKeyToMnemonic(account.sk);
console.log('25-word mnemonic:', mnemonic);
" > generate-mnemonic.js

# Run the script
node generate-mnemonic.js
```

### 4. Goal CLI (For Advanced Users)
If you have the Algorand node software installed:

```bash
# Generate a new account
goal account new

# Export the mnemonic
goal account export -a [YOUR_ACCOUNT_ADDRESS]
```

### 5. Development Script (Recommended for Testing)
The easiest way to generate a 25-word mnemonic for development is to use the built-in script in the Vital Drops project:

```bash
cd backend
npm run generate-mnemonic
```

This script uses the official `algosdk` library to generate a valid Algorand account with a 25-word mnemonic.

## Important Security Notes

1. **TestNet vs MainNet**: For development purposes, use TestNet funds which have no real value
2. **Backup**: Store your mnemonic in a secure location - anyone with access to it controls your funds
3. **Never Share**: Never share your mnemonic with anyone
4. **Environment Variables**: Store your mnemonic securely in environment variables, not in code

## Getting TestNet Algos

After creating your wallet:
1. Go to the [Algorand TestNet Dispenser](https://bank.testnet.algorand.network/)
2. Enter your wallet address
3. Request TestNet ALGOs (they have no monetary value but are needed for transactions)