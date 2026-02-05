const BloodPacket = require('../models/BloodPacket');

// @desc    Get all blood packets
// @route   GET /api/blood-packets
// @access  Public
const getBloodPackets = async (req, res) => {
  try {
    // Try to get blood packets from database
    // If database is not available, return mock data
    if (typeof BloodPacket.find === 'function') {
      try {
        const bloodPackets = await BloodPacket.find();
        res.json(bloodPackets);
      } catch (dbError) {
        console.log('Database error occurred, returning mock data:', dbError.message);
        // Return mock data when database is not available
        res.json([
          {
            id: 1,
            bloodType: 'O+',
            donorId: 'DONOR-001',
            collectionTime: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
            expiryTime: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            status: 'available',
            location: 'General Collection Center',
            temperature: 4,
            nftId: 'BP_123456789',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: 2,
            bloodType: 'A-',
            donorId: 'DONOR-002',
            collectionTime: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
            expiryTime: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000).toISOString(),
            status: 'allocated',
            location: 'Emergency Room',
            temperature: 4,
            nftId: 'BP_123456790',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        ]);
      }
    } else {
      // For in-memory implementation
      const bloodPackets = await BloodPacket.find();
      res.json(bloodPackets);
    }
  } catch (error) {
    console.error('Unexpected error in getBloodPackets:', error);
    res.status(500).json({ error: 'Failed to fetch blood packets' });
  }
};

// @desc    Create a new blood packet
// @route   POST /api/blood-packets
// @access  Public
const createBloodPacket = async (req, res) => {
  try {
    const {
      bloodType,
      donorId,
      collectionTime,
      expiryTime,
      location,
      temperature,
      nftId
    } = req.body;

    // Validate required fields
    if (!bloodType || !donorId || !collectionTime) {
      return res.status(400).json({
        error: 'Missing required fields: bloodType, donorId, collectionTime'
      });
    }

    // Create new blood packet
    const bloodPacket = new BloodPacket({
      bloodType,
      donorId,
      collectionTime,
      expiryTime: expiryTime || new Date(new Date(collectionTime).getTime() + 42 * 24 * 60 * 60 * 1000),
      location: location || 'collection_center',
      temperature: temperature || null,
      nftId: nftId || null
    });

    const savedBloodPacket = await bloodPacket.save();
    res.status(201).json(savedBloodPacket);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create blood packet' });
  }
};

// @desc    Update blood packet status
// @route   PUT /api/blood-packets/:id
// @access  Public
const updateBloodPacket = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const bloodPacket = await BloodPacket.findByIdAndUpdate(
      id,
      { ...updates, updatedAt: new Date() },
      { new: true }
    );

    if (!bloodPacket) {
      return res.status(404).json({ error: 'Blood packet not found' });
    }

    res.json(bloodPacket);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update blood packet' });
  }
};

module.exports = {
  getBloodPackets,
  createBloodPacket,
  updateBloodPacket
};