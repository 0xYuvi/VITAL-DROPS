const algosdk = require('algosdk');
require('dotenv').config();

async function debugPayment() {
  try {
    // Initialize Algorand client
    const algodClient = new algosdk.Algodv2('', 'https://testnet-api.algonode.cloud', 443);
    
    // Convert mnemonic to secret key
    const account = algosdk.mnemonicToSecretKey(process.env.ALGORAND_MNEMONIC);
    console.log('Account address:', account.addr.toString());
    
    // Get suggested parameters
    const suggestedParams = await algodClient.getTransactionParams().do();
    
    // Create a simple payment transaction
    const txn = algosdk.makePaymentTxnWithSuggestedParamsFromObject({
      from: account.addr.toString(),
      to: account.addr.toString(),
      amount: 0,
      suggestedParams
    });
    
    console.log('Payment transaction created successfully');
    
    // Sign transaction
    const rawSignedTxn = txn.signTxn(account.sk);
    console.log('Transaction signed successfully');
    
    // Submit transaction
    const tx = await algodClient.sendRawTransaction(rawSignedTxn).do();
    console.log('Transaction submitted:', tx.txId);
    
    // Wait for confirmation
    const confirmedTxn = await algosdk.waitForConfirmation(algodClient, tx.txId, 4);
    console.log('Transaction confirmed');
  } catch (error) {
    console.error('Error:', error);
    console.error('Error stack:', error.stack);
  }
}

debugPayment();