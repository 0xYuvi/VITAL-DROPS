// Check if we're in a Node.js environment with MongoDB available
let useMongoDB = false;
try {
  require('mongoose');
  useMongoDB = true;
} catch (error) {
  useMongoDB = false;
}

if (useMongoDB) {
  // MongoDB version
  const mongoose = require('mongoose');

  const bloodPacketSchema = new mongoose.Schema({
    bloodType: {
      type: String,
      required: true,
      enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
    },
    donorId: {
      type: String,
      required: true
    },
    collectionTime: {
      type: Date,
      required: true
    },
    expiryTime: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ['available', 'allocated', 'in-transit', 'used', 'expired'],
      default: 'available'
    },
    location: {
      type: String,
      default: 'collection_center'
    },
    temperature: {
      type: Number,
      default: null
    },
    nftId: {
      type: String,
      default: null
    },
    blockchainHash: {
      type: String,
      default: null
    }
  }, {
    timestamps: true
  });

  module.exports = mongoose.model('BloodPacket', bloodPacketSchema);
} else {
  // In-memory version for environments without MongoDB
  let bloodPackets = [];
  let packetIdCounter = 1;

  class BloodPacket {
    constructor(data) {
      this.id = packetIdCounter++;
      this.bloodType = data.bloodType;
      this.donorId = data.donorId;
      this.collectionTime = new Date(data.collectionTime);
      this.expiryTime = data.expiryTime ? new Date(data.expiryTime) : 
        new Date(new Date(data.collectionTime).getTime() + 42 * 24 * 60 * 60 * 1000);
      this.status = data.status || 'available';
      this.location = data.location || 'collection_center';
      this.temperature = data.temperature || null;
      this.nftId = data.nftId || null;
      this.blockchainHash = data.blockchainHash || null;
      this.createdAt = new Date();
      this.updatedAt = new Date();
    }

    static async find() {
      return bloodPackets;
    }

    static async findByIdAndUpdate(id, updates, options) {
      const index = bloodPackets.findIndex(packet => packet.id == id);
      if (index === -1) return null;
      
      bloodPackets[index] = { ...bloodPackets[index], ...updates, updatedAt: new Date() };
      return bloodPackets[index];
    }

    async save() {
      bloodPackets.push(this);
      return this;
    }
  }

  module.exports = BloodPacket;
}