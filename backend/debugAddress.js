const algosdk = require('algosdk');

async function debugAddress() {
  try {
    // Use a hardcoded address for testing
    const address = "3NGRHLYSQY6SW7GSXC53TNMHLQGWQO35EWQYGUWUJVW736KBFZQRUU53JY";
    
    // Initialize Algorand client
    const algodClient = new algosdk.Algodv2('', 'https://testnet-api.algonode.cloud', 443);
    
    // Get suggested parameters
    const suggestedParams = await algodClient.getTransactionParams().do();
    
    // Create a simple payment transaction with hardcoded address
    const txn = algosdk.makePaymentTxnWithSuggestedParamsFromObject({
      from: address,
      to: address,
      amount: 0,
      suggestedParams
    });
    
    console.log('Payment transaction created successfully with hardcoded address');
  } catch (error) {
    console.error('Error with hardcoded address:', error);
    console.error('Error stack:', error.stack);
  }
  
  try {
    // Convert mnemonic to secret key
    const account = algosdk.mnemonicToSecretKey("cram able language parrot kick climb praise wing soul knee stable chicken cruel harvest silly always scissors just stereo reject bonus crack paper above child");
    console.log('Account address from mnemonic:', account.addr.toString());
    
    // Initialize Algorand client
    const algodClient = new algosdk.Algodv2('', 'https://testnet-api.algonode.cloud', 443);
    
    // Get suggested parameters
    const suggestedParams = await algodClient.getTransactionParams().do();
    
    // Create a simple payment transaction with account address
    const txn = algosdk.makePaymentTxnWithSuggestedParamsFromObject({
      from: account.addr.toString(),
      to: account.addr.toString(),
      amount: 0,
      suggestedParams
    });
    
    console.log('Payment transaction created successfully with account address');
  } catch (error) {
    console.error('Error with account address:', error);
    console.error('Error stack:', error.stack);
  }
}

debugAddress();