const EmergencyRequest = require('../models/EmergencyRequest');
const Hospital = require('../models/Hospital');
const User = require('../models/User');

// @desc    Create a new emergency request
// @route   POST /api/emergency
// @access  Public
const createEmergencyRequest = async (req, res) => {
  try {
    const { patientName, patientAge, bloodType, quantity, hospitalId, requestingDoctor, urgency, location } = req.body;

    // Verify hospital exists
    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      return res.status(404).json({ error: 'Hospital not found' });
    }

    // Create emergency request
    const emergencyRequest = new EmergencyRequest({
      patientName,
      patientAge,
      bloodType,
      quantity,
      hospital: hospitalId,
      requestingDoctor,
      urgency,
      location
    });

    const savedRequest = await emergencyRequest.save();
    
    // Populate hospital details
    await savedRequest.populate('hospital', 'name email');
    
    res.status(201).json(savedRequest);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create emergency request' });
  }
};

// @desc    Get all emergency requests
// @route   GET /api/emergency
// @access  Public
const getEmergencyRequests = async (req, res) => {
  try {
    const requests = await EmergencyRequest.find()
      .populate('hospital', 'name email')
      .populate('matchedDonor', 'name email bloodType');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch emergency requests' });
  }
};

// @desc    Get emergency request by ID
// @route   GET /api/emergency/:id
// @access  Public
const getEmergencyRequestById = async (req, res) => {
  try {
    const request = await EmergencyRequest.findById(req.params.id)
      .populate('hospital', 'name email')
      .populate('matchedDonor', 'name email bloodType');
    
    if (!request) {
      return res.status(404).json({ error: 'Emergency request not found' });
    }
    
    res.json(request);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch emergency request' });
  }
};

// @desc    Update emergency request
// @route   PUT /api/emergency/:id
// @access  Public
const updateEmergencyRequest = async (req, res) => {
  try {
    const { status, matchedDonor, fulfillmentTime } = req.body;

    const request = await EmergencyRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ error: 'Emergency request not found' });
    }

    // Update fields
    if (status) request.status = status;
    if (matchedDonor) request.matchedDonor = matchedDonor;
    if (fulfillmentTime) request.fulfillmentTime = fulfillmentTime;

    const updatedRequest = await request.save();
    
    // Populate hospital and donor details
    await updatedRequest.populate('hospital', 'name email');
    await updatedRequest.populate('matchedDonor', 'name email bloodType');
    
    res.json(updatedRequest);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update emergency request' });
  }
};

// @desc    Match donors to emergency request
// @route   POST /api/emergency/:id/match
// @access  Public
const matchDonorsToEmergency = async (req, res) => {
  try {
    const requestId = req.params.id;
    
    // Get the emergency request
    const request = await EmergencyRequest.findById(requestId);
    if (!request) {
      return res.status(404).json({ error: 'Emergency request not found' });
    }
    
    // Find compatible donors in the same location (Pune, Maharashtra)
    const compatibleDonors = await User.find({
      role: 'donor',
      bloodType: request.bloodType,
      'address.city': 'Pune',
      'address.state': 'Maharashtra'
    });
    
    res.json({
      requestId,
      requiredBloodType: request.bloodType,
      requiredQuantity: request.quantity,
      compatibleDonors: compatibleDonors.map(donor => ({
        id: donor._id,
        name: donor.name,
        email: donor.email,
        lastDonation: donor.lastDonation,
        donationCount: donor.donationCount
      })),
      matchCount: compatibleDonors.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to match donors' });
  }
};

module.exports = {
  createEmergencyRequest,
  getEmergencyRequests,
  getEmergencyRequestById,
  updateEmergencyRequest,
  matchDonorsToEmergency
};