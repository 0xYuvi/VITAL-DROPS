const express = require('express');
const router = express.Router();
const {
  getBloodPackets,
  createBloodPacket,
  updateBloodPacket
} = require('../controllers/bloodPacketController');

// GET /api/blood-packets - Get all blood packets
router.get('/', getBloodPackets);

// POST /api/blood-packets - Create a new blood packet
router.post('/', createBloodPacket);

// PUT /api/blood-packets/:id - Update a blood packet
router.put('/:id', updateBloodPacket);

module.exports = router;