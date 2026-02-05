const algosdk = require('algosdk');
require('dotenv').config();

console.log('Testing mnemonic conversion...');

if (process.env.ALGORAND_MNEMONIC) {
  try {
    console.log('Mnemonic found, attempting conversion...');
    const account = algosdk.mnemonicToSecretKey(process.env.ALGORAND_MNEMONIC);
    console.log('Success! Account address:', account.addr);
    console.log('Secret key length:', account.sk.length);
  } catch (error) {
    console.error('Failed to convert mnemonic:', error.message);
    console.error('Error stack:', error.stack);
  }
} else {
  console.log('No mnemonic found in environment variables');
}