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
    
    // Create ASA transaction using the older method
    const txn = algosdk.makeAssetCreateTxn(
      account.addr.toString(),
      suggestedParams,
      1000000, // total
      0, // decimals
      false, // defaultFrozen
      account.addr.toString(), // manager
      account.addr.toString(), // reserve
      account.addr.toString(), // freeze
      account.addr.toString(), // clawback
      "BloodPacket", // assetName
      "BP", // unitName
      "https://vitaldrops.com", // url
      undefined // metadataHash
    );
    
    // Sign transaction
    const rawSignedTxn = txn.signTxn(account.sk);
    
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
  }
}

debugASA();