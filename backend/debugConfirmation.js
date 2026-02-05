const algosdk = require('algosdk');
require('dotenv').config();

async function debugConfirmation() {
  try {
    // Initialize Algorand client
    const algodClient = new algosdk.Algodv2('', 'https://testnet-api.algonode.cloud', 443);
    
    // Convert mnemonic to secret key
    const account = algosdk.mnemonicToSecretKey(process.env.ALGORAND_MNEMONIC);
    
    // Get suggested parameters
    const suggestedParams = await algodClient.getTransactionParams().do();
    
    // Create a simple payment transaction
    const txn = algosdk.makePaymentTxnWithSuggestedParamsFromObject({
      from: account.addr.toString(),
      to: account.addr.toString(),
      amount: 0,
      suggestedParams
    });
    
    // Sign transaction
    const rawSignedTxn = txn.signTxn(account.sk);
    
    // Submit transaction
    const tx = await algodClient.sendRawTransaction(rawSignedTxn).do();
    console.log('Transaction submitted:', tx.txId);
    
    // Wait for confirmation with a reasonable timeout
    console.log('Waiting for confirmation...');
    const confirmedTxn = await algosdk.waitForConfirmation(algodClient, tx.txId, 4);
    console.log('Transaction confirmed:', confirmedTxn);
  } catch (error) {
    console.error('Error:', error);
    console.error('Error stack:', error.stack);
  }
}

debugConfirmation();