// Migration script to update existing blood packets to use Algorand blockchain
const mongoose = require('mongoose');
const BlockchainService = require('../services/blockchainService');

// Load environment variables
require('dotenv').config();

// BloodPacket model (simplified version for migration)
const bloodPacketSchema = new mongoose.Schema({
  bloodType: String,
  collectionDate: Date,
  expiryDate: Date,
  donor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Donor'
  },
  hospital: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hospital'
  },
  status: {
    type: String,
    enum: ['available', 'requested', 'in_transit', 'used', 'expired'],
    default: 'available'
  },
  blockchain: {
    nftId: String,
    transactionId: String,
    mintedAt: Date,
    burnedAt: Date
  }
});

const BloodPacket = mongoose.model('BloodPacket', bloodPacketSchema);

async function migrateBloodPacketsToAlgorand() {
  console.log('Starting migration to Algorand blockchain...');
  
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✓ Connected to MongoDB');
    
    // Initialize blockchain service
    const blockchainService = new BlockchainService();
    await blockchainService.initialize();
    console.log('✓ Algorand service initialized');
    
    // Find all blood packets without blockchain data
    const bloodPackets = await BloodPacket.find({
      'blockchain.nftId': { $exists: false }
    });
    
    console.log(`Found ${bloodPackets.length} blood packets to migrate`);
    
    // Process each blood packet
    for (let i = 0; i < bloodPackets.length; i++) {
      const bloodPacket = bloodPackets[i];
      console.log(`Processing blood packet ${i + 1}/${bloodPackets.length}: ${bloodPacket._id}`);
      
      try {
        // Create blockchain data for the blood packet
        const bloodPacketData = {
          donorId: bloodPacket.donor ? bloodPacket.donor.toString() : 'unknown',
          bloodType: bloodPacket.bloodType,
          collectionDate: bloodPacket.collectionDate.toISOString(),
          expiryDate: bloodPacket.expiryDate.toISOString(),
          hospitalId: bloodPacket.hospital ? bloodPacket.hospital.toString() : '',
          status: bloodPacket.status
        };
        
        // Mint the blood packet on the blockchain
        const mintResult = await blockchainService.mintBloodPacket(bloodPacketData);
        
        // Update the blood packet with blockchain data
        bloodPacket.blockchain = {
          nftId: mintResult.nftId,
          transactionId: mintResult.transactionId,
          mintedAt: new Date()
        };
        
        // Save the updated blood packet
        await bloodPacket.save();
        console.log(`✓ Migrated blood packet ${bloodPacket._id} with NFT ID: ${mintResult.nftId}`);
      } catch (error) {
        console.error(`✗ Failed to migrate blood packet ${bloodPacket._id}:`, error.message);
      }
    }
    
    console.log('Migration completed!');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

// Run the migration
migrateBloodPacketsToAlgorand();