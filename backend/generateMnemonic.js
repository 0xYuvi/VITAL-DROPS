const algosdk = require('algosdk');

/**
 * Generate a new Algorand account with a 25-word mnemonic
 * This is for development/testing purposes only
 */
function generateMnemonic() {
  try {
    // Generate a new account
    const account = algosdk.generateAccount();
    
    // Convert the secret key to a 25-word mnemonic
    const mnemonic = algosdk.secretKeyToMnemonic(account.sk);
    
    // Display the account information
    console.log('=== Algorand Account Generated ===');
    console.log('Address:', account.addr.toString());
    console.log('Mnemonic:', mnemonic);
    console.log('');
    console.log('⚠️  WARNING: This is for DEVELOPMENT/TESTING purposes only!');
    console.log('⚠️  DO NOT use this account for production or store real funds!');
    console.log('⚠️  Keep your mnemonic secure and never share it!');
    
    return {
      address: account.addr,
      mnemonic: mnemonic
    };
  } catch (error) {
    console.error('Error generating mnemonic:', error.message);
    throw error;
  }
}

// If run directly, generate and display a new mnemonic
if (require.main === module) {
  generateMnemonic();
}

module.exports = { generateMnemonic };