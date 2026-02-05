const algosdk = require('algosdk');
require('dotenv').config();

async function debugASA() {
  try {
    // Initialize Algorand client
    const algodClient = new algosdk.Algodv2('', 'https://testnet-api.algonode.cloud', 443);
    
    // Convert mnemonic to secret key
    const account = algosdk.mnemonicToSecretKey(process.env.ALGORAND_MNEMONIC);
    console.log('Account address:', account.addr.toString());
    
    // Get suggested parameters
    const suggestedParams = await algodClient.getTransactionParams().do();
    
    // Log the parameters to see what we're working with
    console.log('Suggested params:', suggestedParams);
    
    // Create ASA transaction with minimal parameters
    const txn = algosdk.makeAssetCreateTxnWithSuggestedParamsFromObject({
      from: account.addr.toString(),
      suggestedParams: suggestedParams,
      assetName: "BloodPacket",
      unitName: "BP",
      total: 1000000,
      decimals: 0
    });
    
    console.log('Transaction created successfully');
    
    // Sign transaction
    const rawSignedTxn = txn.signTxn(account.sk);
    console.log('Transaction signed successfully');
    
    // Submit transaction
    const tx = await algodClient.sendRawTransaction(rawSignedTxn).do();
    console.log('Transaction submitted:', tx.txId);
    
    // Wait for confirmation
    const confirmedTxn = await algosdk.waitForConfirmation(algodClient, tx.txId, 4);
    console.log('Transaction confirmed');
    
    // Get the asset ID
    const assetId = confirmedTxn["asset-index"];
    console.log(`Created ASA with ID: ${assetId}`);
  } catch (error) {
    console.error('Error:', error);
    console.error('Error stack:', error.stack);
  }
}

debugASA();