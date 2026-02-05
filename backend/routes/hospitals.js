const express = require('express');
const router = express.Router();
const {
  registerHospital,
  getHospitals,
  getHospitalById,
  updateHospital,
  updateInventory
} = require('../controllers/hospitalController');

// POST /api/hospitals - Register a new hospital
router.post('/', registerHospital);

// GET /api/hospitals - Get all hospitals
router.get('/', getHospitals);

// GET /api/hospitals/:id - Get hospital by ID
router.get('/:id', getHospitalById);

// PUT /api/hospitals/:id - Update hospital
router.put('/:id', updateHospital);

// PUT /api/hospitals/:id/inventory - Update hospital inventory
router.put('/:id/inventory', updateInventory);

module.exports = router;