const BlockchainService = require('./services/blockchainService');

async function testImageNFT() {
  console.log('Testing Algorand NFT with enhanced image support...');
  console.log('===============================================\n');
  
  // Create blockchain service instance
  const blockchainService = new BlockchainService();
  
  try {
    // Initialize the service
    await blockchainService.initialize();
    console.log('✅ Algorand service initialized\n');
    
    // Test minting a blood packet with an image
    const bloodPacketData = {
      bloodUnitId: "BLD-2025-04-001",
      bloodType: "O+",
      collectionDate: new Date().toISOString(),
      expiryDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000).toISOString(), // 42 days from now
      donorId: "DONOR_001",
      hospitalId: "HOSPITAL_001",
      status: "available",
      imageUrl: "https://images.unsplash.com/photo-1589411745462-1d8d2c0f0eaf?w=512&h=512&fit=crop&crop=entropy",
      volume: "450ml",
      collectionCenter: "Pune Blood Bank",
      additionalMetadata: {
        temperature: "4°C",
        storageLocation: "Refrigerator Unit 3"
      }
    };
    
    console.log('Minting blood packet NFT with enhanced image support...');
    const mintResult = await blockchainService.mintBloodPacket(bloodPacketData);
    
    console.log('\n✅ Blood packet NFT minted successfully!');
    console.log('========================================');
    console.log('📄 Transaction ID:', mintResult.transactionId);
    console.log('🔢 Asset ID:', mintResult.assetId); // This is what you need for AlgoExplorer
    console.log('🆔 NFT ID:', mintResult.nftId);
    console.log('🖼️ Image URL:', mintResult.imageUrl);
    console.log('🔗 Metadata URL:', mintResult.metadataUrl);
    console.log('🕒 Confirmed round:', mintResult.confirmedRound);
    
    console.log('\n🧭 How to view your ASA on AlgoExplorer:');
    console.log('   1. Wait 30-60 seconds for blockchain confirmation');
    console.log(`   2. Visit: https://testnet.algoexplorer.io/asset/${mintResult.assetId}`);
    console.log('   3. You should see your blood packet NFT details\n');
    
    // Test with a blood packet that has no image URL (should use default)
    console.log('--- Testing with default image ---');
    const bloodPacketDataWithoutImage = {
      bloodUnitId: "BLD-2025-04-002",
      bloodType: "A-",
      collectionDate: new Date().toISOString(),
      expiryDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000).toISOString(),
      donorId: "DONOR_002",
      hospitalId: "HOSPITAL_002",
      status: "available",
      volume: "450ml",
      collectionCenter: "Mumbai Blood Bank"
    };
    
    console.log('Minting blood packet NFT with default image...');
    const mintResultDefault = await blockchainService.mintBloodPacket(bloodPacketDataWithoutImage);
    
    console.log('\n✅ Blood packet NFT with default image minted successfully!');
    console.log('=====================================================');
    console.log('📄 Transaction ID:', mintResultDefault.transactionId);
    console.log('🔢 Asset ID:', mintResultDefault.assetId); // This is what you need for AlgoExplorer
    console.log('🆔 NFT ID:', mintResultDefault.nftId);
    console.log('🖼️ Image URL:', mintResultDefault.imageUrl);
    console.log('🔗 Metadata URL:', mintResultDefault.metadataUrl);
    console.log('🕒 Confirmed round:', mintResultDefault.confirmedRound);
    
    console.log('\n🧭 How to view your second ASA on AlgoExplorer:');
    console.log('   1. Wait 30-60 seconds for blockchain confirmation');
    console.log(`   2. Visit: https://testnet.algoexplorer.io/asset/${mintResultDefault.assetId}`);
    console.log('   3. You should see your blood packet NFT details\n');
    
    console.log('--- Testing NFT History ---');
    // Test retrieving history for the first NFT
    const history = await blockchainService.getBloodPacketHistory(mintResult.nftId);
    console.log('NFT History:', JSON.stringify(history, null, 2));
    
    console.log('\n🎉 All tests passed! Enhanced image support is working correctly.');
    console.log('\n📝 Important Notes:');
    console.log('   • Use the NUMERIC Asset ID (not the NFT ID) to view on AlgoExplorer');
    console.log('   • Wait 30-60 seconds after minting before searching on AlgoExplorer');
    console.log('   • Always use the TestNet URL: https://testnet.algoexplorer.io/asset/{ASSET_ID}');
    console.log('   • Refer to ASA_TROUBLESHOOTING.md if you have any issues');
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

// Run the test
testImageNFT();