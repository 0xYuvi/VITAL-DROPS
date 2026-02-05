const express = require('express');
const router = express.Router();
const {
  createEmergencyRequest,
  getEmergencyRequests,
  getEmergencyRequestById,
  updateEmergencyRequest,
  matchDonorsToEmergency
} = require('../controllers/emergencyController');

// POST /api/emergency - Create a new emergency request
router.post('/', createEmergencyRequest);

// GET /api/emergency - Get all emergency requests
router.get('/', getEmergencyRequests);

// GET /api/emergency/:id - Get emergency request by ID
router.get('/:id', getEmergencyRequestById);

// PUT /api/emergency/:id - Update emergency request
router.put('/:id', updateEmergencyRequest);

// POST /api/emergency/:id/match - Match donors to emergency request
router.post('/:id/match', matchDonorsToEmergency);

module.exports = router;