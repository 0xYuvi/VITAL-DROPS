const algosdk = require('algosdk');
const NFTImageHelper = require('../utils/nftImageHelper');
require('dotenv').config(); // Load environment variables

// Blockchain service for Algorand operations
class BlockchainService {
  constructor() {
    // Load configuration from environment variables
    this.algodServer = process.env.ALGOD_SERVER || 'https://testnet-api.algonode.cloud';
    this.algodPort = process.env.ALGOD_PORT || 443;
    this.algodToken = process.env.ALGOD_TOKEN || '';
    this.indexerServer = process.env.INDEXER_SERVER || 'https://testnet-idx.algonode.cloud';
    this.indexerPort = process.env.INDEXER_PORT || 443;
    this.indexerToken = process.env.INDEXER_TOKEN || '';
    
    // Initialize Algorand clients
    this.algodClient = new algosdk.Algodv2(this.algodToken, this.algodServer, this.algodPort);
    this.indexerClient = new algosdk.Indexer(this.indexerToken, this.indexerServer, this.indexerPort);
    
    // Account from mnemonic
    this.account = null;
    console.log('Checking for ALGORAND_MNEMONIC in environment...');
    console.log('ALGORAND_MNEMONIC exists:', !!process.env.ALGORAND_MNEMONIC);
    
    if (process.env.ALGORAND_MNEMONIC) {
      try {
        console.log('Attempting to convert mnemonic to secret key...');
        const account = algosdk.mnemonicToSecretKey(process.env.ALGORAND_MNEMONIC);
        this.account = account;
        console.log(`Initialized account: ${account.addr.toString()}`);
      } catch (error) {
        console.error('Failed to initialize account from mnemonic:', error);
        console.error('Error message:', error.message);
      }
    } else {
      console.log('No ALGORAND_MNEMONIC found in environment variables');
    }
    
    // ASA ID for blood packets (will be set after creating the asset)
    this.assetId = process.env.ASSET_ID || 0;
  }

  // Initialize blockchain connection
  async initialize() {
    try {
      // Check if we can connect to the network
      const status = await this.algodClient.status().do();
      console.log('Algorand service initialized. Network status:', status);
      
      // If we don't have an asset ID, we might need to create one
      if (this.assetId === 0 && this.account) {
        console.log('No asset ID configured. You may need to create a blood packet ASA.');
      }
    } catch (error) {
      console.error('Failed to initialize Algorand service:', error);
    }
  }

  // Create a new ASA for blood packets
  async createBloodPacketASA() {
    if (!this.account) {
      throw new Error('Account not initialized. Please set ALGORAND_MNEMONIC in environment variables.');
    }

    try {
      // Get account info
      const accountInfo = await this.algodClient.accountInformation(this.account.addr.toString()).do();
      const suggestedParams = await this.algodClient.getTransactionParams().do();
      
      // Load ASA configuration
      const asaConfig = require('../contracts/bloodPacketASA.json');
      
      // Create ASA transaction
      const txn = algosdk.makeAssetCreateTxnWithSuggestedParamsFromObject({
        from: this.account.addr.toString(),
        suggestedParams,
        assetName: asaConfig.asset_name,
        unitName: asaConfig.unit_name,
        total: asaConfig.total,
        decimals: asaConfig.decimals,
        defaultFrozen: asaConfig.default_frozen,
        url: asaConfig.url,
        manager: this.account.addr.toString(),
        reserve: this.account.addr.toString(),
        freeze: this.account.addr.toString(),
        clawback: this.account.addr.toString()
      });
      
      // Sign transaction
      const rawSignedTxn = txn.signTxn(this.account.sk);
      
      // Submit transaction
      const tx = await this.algodClient.sendRawTransaction(rawSignedTxn).do();
      
      // Wait for confirmation
      const confirmedTxn = await algosdk.waitForConfirmation(this.algodClient, tx.txId, 4);
      
      // Get the asset ID
      const assetId = confirmedTxn["asset-index"];
      this.assetId = assetId;
      
      console.log(`Created blood packet ASA with ID: ${assetId}`);
      
      return {
        assetId,
        transactionId: tx.txId,
        confirmedRound: confirmedTxn["confirmed-round"]
      };
    } catch (error) {
      console.error('Failed to create blood packet ASA:', error);
      throw error;
    }
  }

  // Mint a new blood packet (create a new ASA instance)
  async mintBloodPacket(bloodPacketData) {
    if (!this.account) {
      throw new Error('Account not initialized. Please set ALGORAND_MNEMONIC in environment variables.');
    }

    try {
      // For each blood packet, we'll create a new ASA with unique metadata
      const suggestedParams = await this.algodClient.getTransactionParams().do();
      
      // Handle image URL - either provided or use a default
      let imageUrl = bloodPacketData.imageUrl;
      if (!imageUrl || !NFTImageHelper.isValidImageUrl(imageUrl)) {
        // Use a default image if none provided or invalid
        imageUrl = 'https://placehold.co/512x512?text=Blood+Packet';
      }
      
      // Create metadata using our enhanced helper
      const { txn, metadataUrl, imageUrl: finalImageUrl } = await NFTImageHelper.createBloodPacketASAWithImage(
        this.algodClient,
        this.account,
        bloodPacketData,
        imageUrl
      );
      
      // Sign transaction
      const rawSignedTxn = txn.signTxn(this.account.sk);
      
      // Submit transaction
      const tx = await this.algodClient.sendRawTransaction(rawSignedTxn).do();
      
      // Wait for confirmation
      const confirmedTxn = await algosdk.waitForConfirmation(this.algodClient, tx.txId, 4);
      
      // Get the asset ID
      const assetId = confirmedTxn["asset-index"];
      
      // Generate a unique NFT ID based on the asset ID
      const nftId = `BP_${assetId}`;
      
      console.log(`Minted blood packet NFT: ${nftId}`);
      
      return {
        nftId,
        assetId,
        transactionId: tx.txId,
        confirmedRound: confirmedTxn["confirmed-round"],
        metadata: bloodPacketData,
        imageUrl: finalImageUrl,
        metadataUrl: metadataUrl
      };
    } catch (error) {
      console.error('Failed to mint blood packet:', error);
      throw error;
    }
  }

  // Opt-in to an ASA (needed to receive ASA transfers)
  async optInToASA(assetId) {
    if (!this.account) {
      throw new Error('Account not initialized. Please set ALGORAND_MNEMONIC in environment variables.');
    }

    try {
      const suggestedParams = await this.algodClient.getTransactionParams().do();
      
      // Create opt-in transaction
      const txn = algosdk.makeAssetTransferTxnWithSuggestedParamsFromObject({
        from: this.account.addr.toString(),
        to: this.account.addr.toString(),
        assetIndex: assetId,
        amount: 0, // Opt-in transactions have amount 0
        suggestedParams
      });
      
      // Sign transaction
      const rawSignedTxn = txn.signTxn(this.account.sk);
      
      // Submit transaction
      const tx = await this.algodClient.sendRawTransaction(rawSignedTxn).do();
      
      // Wait for confirmation
      const confirmedTxn = await algosdk.waitForConfirmation(this.algodClient, tx.txId, 4);
      
      console.log(`Opted in to ASA ${assetId}`);
      
      return {
        transactionId: tx.txId,
        confirmedRound: confirmedTxn["confirmed-round"]
      };
    } catch (error) {
      console.error('Failed to opt-in to ASA:', error);
      throw error;
    }
  }

  // Update blood packet with new telemetry data (transfer to self with new note)
  async updateNFTTelemetry(nftId, telemetryData) {
    if (!this.account) {
      throw new Error('Account not initialized. Please set ALGORAND_MNEMONIC in environment variables.');
    }

    try {
      // Extract asset ID from nftId (format: BP_assetId)
      const assetId = parseInt(nftId.split('_')[1]);
      
      // First, opt-in to the ASA if we haven't already
      try {
        await this.optInToASA(assetId);
      } catch (optInError) {
        // If we're already opted in, this will fail, which is fine
        console.log('Already opted in to ASA or opt-in failed:', optInError.message);
      }
      
      const suggestedParams = await this.algodClient.getTransactionParams().do();
      
      // Create a transfer transaction to self with updated telemetry data in note
      const txn = algosdk.makeAssetTransferTxnWithSuggestedParamsFromObject({
        from: this.account.addr.toString(),
        to: this.account.addr.toString(),
        assetIndex: assetId,
        amount: 0, // We're not transferring units, just updating metadata
        note: new TextEncoder().encode(JSON.stringify({
          nftId,
          telemetry: telemetryData,
          timestamp: new Date().toISOString()
        })),
        suggestedParams
      });
      
      // Sign transaction
      const rawSignedTxn = txn.signTxn(this.account.sk);
      
      // Submit transaction
      const tx = await this.algodClient.sendRawTransaction(rawSignedTxn).do();
      
      // Wait for confirmation
      const confirmedTxn = await algosdk.waitForConfirmation(this.algodClient, tx.txId, 4);
      
      console.log(`Updated blood packet ${nftId} with telemetry data`);
      
      return {
        nftId,
        transactionId: tx.txId,
        confirmedRound: confirmedTxn["confirmed-round"],
        telemetryData,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Failed to update blood packet telemetry:', error);
      throw error;
    }
  }

  // Burn blood packet (transfer the ASA back to the creator)
  async burnBloodPacketNFT(nftId) {
    if (!this.account) {
      throw new Error('Account not initialized. Please set ALGORAND_MNEMONIC in environment variables.');
    }

    try {
      // Extract asset ID from nftId (format: BP_assetId)
      const assetId = parseInt(nftId.split('_')[1]);
      
      const suggestedParams = await this.algodClient.getTransactionParams().do();
      
      // Transfer the ASA back to the creator (our account) to effectively "burn" it
      // We can't use closeRemainderTo from the allocating account, so we just transfer it to ourselves
      const txn = algosdk.makeAssetTransferTxnWithSuggestedParamsFromObject({
        from: this.account.addr.toString(),
        to: this.account.addr.toString(),
        assetIndex: assetId,
        amount: 1, // Transfer the single unit back to ourselves
        note: new TextEncoder().encode(JSON.stringify({
          nftId,
          action: "burn",
          timestamp: new Date().toISOString()
        })),
        suggestedParams
      });
      
      // Sign transaction
      const rawSignedTxn = txn.signTxn(this.account.sk);
      
      // Submit transaction
      const tx = await this.algodClient.sendRawTransaction(rawSignedTxn).do();
      
      // Wait for confirmation
      const confirmedTxn = await algosdk.waitForConfirmation(this.algodClient, tx.txId, 4);
      
      console.log(`Burned blood packet NFT: ${nftId}`);
      
      return {
        nftId,
        transactionId: tx.txId,
        confirmedRound: confirmedTxn["confirmed-round"],
        burned: true,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Failed to burn blood packet:', error);
      throw error;
    }
  }
  
  // Get transaction history for a blood packet
  async getBloodPacketHistory(nftId) {
    if (!this.indexerClient) {
      throw new Error('Indexer client not initialized');
    }

    try {
      // Extract asset ID from nftId (format: BP_assetId)
      const assetId = parseInt(nftId.split('_')[1]);
      
      // Search for transactions involving this asset
      const response = await this.indexerClient.searchForTransactions()
        .assetID(assetId)
        .do();
      
      // Process transactions to build history
      const history = response.transactions.map(tx => {
        let action = "transfer";
        let metadata = {};
        
        // Try to parse note data
        if (tx.note) {
          try {
            const noteData = JSON.parse(new TextDecoder().decode(Buffer.from(tx.note, 'base64')));
            metadata = noteData;
            if (noteData.action) {
              action = noteData.action;
            } else if (noteData.telemetry) {
              action = "telemetry_update";
            }
          } catch (e) {
            // Note wasn't JSON, that's okay
          }
        }
        
        return {
          action,
          timestamp: tx.roundTime ? new Date(tx.roundTime * 1000).toISOString() : new Date().toISOString(),
          transactionId: tx.id,
          metadata
        };
      });
      
      console.log(`Retrieved history for blood packet: ${nftId}`);
      
      return {
        nftId,
        history
      };
    } catch (error) {
      console.error('Failed to retrieve blood packet history:', error);
      throw error;
    }
  }
}

module.exports = BlockchainService