const algosdk = require('algosdk');

async function debugAlgosdkExample() {
  try {
    // Generate an account
    const account = algosdk.generateAccount();
    const mnemonic = algosdk.secretKeyToMnemonic(account.sk);
    console.log('Generated account:', account.addr);
    console.log('Mnemonic:', mnemonic);
    
    // Create a simple payment transaction
    const suggestedParams = {
      flatFee: false,
      fee: 1000,
      firstRound: 57064716,
      lastRound: 57065716,
      genesisID: 'testnet-v1.0',
      genesisHash: 'SGO1GKSzyE7IEPItTxCBqw8XcfBZp6wgnuYvfw=='
    };
    
    // Decode the genesis hash using Buffer (Node.js built-in)
    const genesisHashBytes = Buffer.from(suggestedParams.genesisHash, 'base64');
    
    // Create transaction with proper parameters
    const txn = algosdk.makePaymentTxnWithSuggestedParamsFromObject({
      from: account.addr,
      to: account.addr,
      amount: 0,
      suggestedParams: {
        ...suggestedParams,
        genesisHash: genesisHashBytes
      }
    });
    
    console.log('Transaction created successfully with generated account');
  } catch (error) {
    console.error('Error with algosdk example:', error);
    console.error('Error stack:', error.stack);
  }
}

debugAlgosdkExample();