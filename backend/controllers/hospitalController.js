const Hospital = require('../models/Hospital');

// @desc    Register a new hospital
// @route   POST /api/hospitals
// @access  Public
const registerHospital = async (req, res) => {
  try {
    const { name, email, phone, address, licenseNumber, contactPerson } = req.body;

    // Check if hospital already exists
    const hospitalExists = await Hospital.findOne({ email });
    if (hospitalExists) {
      return res.status(400).json({ error: 'Hospital already exists' });
    }

    // Create hospital
    const hospital = new Hospital({
      name,
      email,
      phone,
      address,
      licenseNumber,
      contactPerson
    });

    const savedHospital = await hospital.save();
    res.status(201).json(savedHospital);
  } catch (error) {
    res.status(500).json({ error: 'Failed to register hospital' });
  }
};

// @desc    Get all hospitals
// @route   GET /api/hospitals
// @access  Public
const getHospitals = async (req, res) => {
  try {
    const hospitals = await Hospital.find();
    res.json(hospitals);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch hospitals' });
  }
};

// @desc    Get hospital by ID
// @route   GET /api/hospitals/:id
// @access  Public
const getHospitalById = async (req, res) => {
  try {
    const hospital = await Hospital.findById(req.params.id);
    if (!hospital) {
      return res.status(404).json({ error: 'Hospital not found' });
    }
    res.json(hospital);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch hospital' });
  }
};

// @desc    Update hospital
// @route   PUT /api/hospitals/:id
// @access  Public
const updateHospital = async (req, res) => {
  try {
    const { name, email, phone, address, licenseNumber, contactPerson, inventory } = req.body;

    const hospital = await Hospital.findById(req.params.id);
    if (!hospital) {
      return res.status(404).json({ error: 'Hospital not found' });
    }

    // Update fields
    if (name) hospital.name = name;
    if (email) hospital.email = email;
    if (phone) hospital.phone = phone;
    if (address) hospital.address = address;
    if (licenseNumber) hospital.licenseNumber = licenseNumber;
    if (contactPerson) hospital.contactPerson = contactPerson;
    if (inventory) hospital.inventory = inventory;

    const updatedHospital = await hospital.save();
    res.json(updatedHospital);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update hospital' });
  }
};

// @desc    Update hospital inventory
// @route   PUT /api/hospitals/:id/inventory
// @access  Public
const updateInventory = async (req, res) => {
  try {
    const { bloodType, quantity } = req.body;

    const hospital = await Hospital.findById(req.params.id);
    if (!hospital) {
      return res.status(404).json({ error: 'Hospital not found' });
    }

    // Find the blood type in inventory or add it
    const inventoryIndex = hospital.inventory.findIndex(item => item.bloodType === bloodType);
    
    if (inventoryIndex > -1) {
      // Update existing inventory
      hospital.inventory[inventoryIndex].quantity = quantity;
      hospital.inventory[inventoryIndex].lastUpdated = new Date();
    } else {
      // Add new inventory item
      hospital.inventory.push({
        bloodType,
        quantity,
        lastUpdated: new Date()
      });
    }

    const updatedHospital = await hospital.save();
    res.json(updatedHospital);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update inventory' });
  }
};

module.exports = {
  registerHospital,
  getHospitals,
  getHospitalById,
  updateHospital,
  updateInventory
};