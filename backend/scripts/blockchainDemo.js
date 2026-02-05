/**
 * Blockchain Demo Script
 * Demonstrates basic blockchain operations for the Vital Drops project
 * Run with: node scripts/blockchainDemo.js
 */

const BlockchainService = require('../services/blockchainService');

async function runBlockchainDemo() {
  console.log('=== Vital Drops Blockchain Demo ===\n');
  
  try {
    // Initialize blockchain service
    console.log('1. Initializing blockchain service...');
    const blockchainService = new BlockchainService();
    await blockchainService.initialize();
    
    if (!blockchainService.account) {
      console.error('❌ Account not initialized. Please check your .env file and ALGORAND_MNEMONIC');
      process.exit(1);
    }
    
    console.log('✅ Blockchain service initialized\n');
    
    // Mint a new blood packet NFT
    console.log('2. Minting a new blood packet NFT...');
    const bloodPacketData = {
      donorId: "DONOR_DEMO_001",
      bloodType: "A+",
      collectionDate: new Date().toISOString(),
      expiryDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000).toISOString(),
      hospitalId: "HOSPITAL_DEMO_001",
      status: "available",
      volume: "450ml"
    };
    
    const mintResult = await blockchainService.mintBloodPacket(bloodPacketData);
    console.log('✅ Blood packet NFT minted successfully');
    console.log('   NFT ID:', mintResult.nftId);
    console.log('   Asset ID:', mintResult.assetId);
    console.log('   Transaction ID:', mintResult.transactionId);
    console.log('');
    
    // Update with telemetry data
    console.log('3. Updating with telemetry data...');
    const telemetryData = {
      temperature: 3.8,
      humidity: 42,
      location: "Blood Bank Storage Unit 1",
      timestamp: new Date().toISOString(),
      handledBy: "Nurse Johnson"
    };
    
    const updateResult = await blockchainService.updateNFTTelemetry(mintResult.nftId, telemetryData);
    console.log('✅ Telemetry data updated successfully');
    console.log('   Transaction ID:', updateResult.transactionId);
    console.log('');
    
    // Get transaction history
    console.log('4. Retrieving transaction history...');
    const historyResult = await blockchainService.getBloodPacketHistory(mintResult.nftId);
    console.log('✅ Retrieved transaction history');
    console.log('   Number of transactions:', historyResult.history.length);
    console.log('   Latest transaction:', historyResult.history[historyResult.history.length - 1].action);
    console.log('');
    
    // Display a summary
    console.log('=== Summary ===');
    console.log('Blood Packet NFT:', mintResult.nftId);
    console.log('Total Transactions:', historyResult.history.length);
    console.log('Current Status: Available with telemetry data');
    console.log('');
    
    // Optional: Burn the NFT (uncomment to enable)
    /*
    console.log('5. Burning the blood packet NFT...');
    const burnResult = await blockchainService.burnBloodPacketNFT(mintResult.nftId);
    console.log('✅ Blood packet NFT burned successfully');
    console.log('   Transaction ID:', burnResult.transactionId);
    console.log('');
    */
    
    console.log('🎉 Demo completed successfully!');
    
  } catch (error) {
    console.error('❌ Demo failed with error:', error.message);
    console.error('Stack trace:', error.stack);
    process.exit(1);
  }
}

// Run the demo
if (require.main === module) {
  runBlockchainDemo();
}

module.exports = { runBlockchainDemo };