const algosdk = require('algosdk');

async function debugManualTxn() {
  try {
    // Use a hardcoded address for testing
    const address = "3NGRHLYSQY6SW7GSXC53TNMHLQGWQO35EWQYGUWUJVW736KBFZQRUU53JY";
    
    // Decode the genesis hash
    const genesisHash = algosdk.base64ToBytes('SGO1GKSzyE7IEPItTxCBqw8XcfBZp6wgnuYvfw==');
    
    // Create a simple payment transaction with manual parameters
    const txn = new algosdk.Transaction({
      type: 'pay',
      from: address,
      to: address,
      amount: 0,
      fee: 1000,
      firstRound: 57064716,
      lastRound: 57065716,
      genesisID: 'testnet-v1.0',
      genesisHash: genesisHash
    });
    
    console.log('Manual payment transaction created successfully');
  } catch (error) {
    console.error('Error with manual transaction:', error);
    console.error('Error stack:', error.stack);
  }
}

debugManualTxn();