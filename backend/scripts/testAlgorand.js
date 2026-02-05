const BlockchainService = require('../services/blockchainService');

async function testAlgorandIntegration() {
  console.log('Testing Algorand integration...');
  
  // Create blockchain service instance
  const blockchainService = new BlockchainService();
  
  try {
    // Initialize the service
    await blockchainService.initialize();
    console.log('✓ Algorand service initialized');
    
    // Test minting a blood packet
    const bloodPacketData = {
      donorId: "DONOR_001",
      bloodType: "O+",
      collectionDate: new Date().toISOString(),
      expiryDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000).toISOString(), // 42 days from now
      hospitalId: "",
      status: "available"
    };
    
    console.log('Minting blood packet...');
    const mintResult = await blockchainService.mintBloodPacket(bloodPacketData);
    console.log('✓ Blood packet minted:', mintResult);
    
    // Test updating telemetry data
    const telemetryData = {
      temperature: 4.2,
      humidity: 45,
      location: "Storage Unit A",
      timestamp: new Date().toISOString()
    };
    
    console.log('Updating telemetry data...');
    const updateResult = await blockchainService.updateNFTTelemetry(mintResult.nftId, telemetryData);
    console.log('✓ Telemetry data updated:', updateResult);
    
    // Test burning the blood packet
    console.log('Burning blood packet...');
    const burnResult = await blockchainService.burnBloodPacketNFT(mintResult.nftId);
    console.log('✓ Blood packet burned:', burnResult);
    
    // Test getting history
    console.log('Getting transaction history...');
    const historyResult = await blockchainService.getBloodPacketHistory(mintResult.nftId);
    console.log('✓ Transaction history retrieved:', historyResult.history.length, 'transactions');
    
    console.log('All tests passed!');
  } catch (error) {
    console.error('Test failed:', error);
  }
}

// Run the test
testAlgorandIntegration();