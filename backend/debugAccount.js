const algosdk = require('algosdk');
require('dotenv').config();

async function debugAccount() {
  try {
    // Initialize Algorand client
    const algodClient = new algosdk.Algodv2('', 'https://testnet-api.algonode.cloud', 443);
    
    // Convert mnemonic to secret key
    const account = algosdk.mnemonicToSecretKey(process.env.ALGORAND_MNEMONIC);
    console.log('Account address:', account.addr.toString());
    
    // Get account information
    console.log('Getting account information...');
    const accountInfo = await algodClient.accountInformation(account.addr.toString()).do();
    console.log('Account info retrieved successfully');
    console.log('Account balance:', accountInfo.amount);
  } catch (error) {
    console.error('Error:', error);
  }
}

debugAccount();