const express = require('express');
const router = express.Router();
const BlockchainController = require('../controllers/blockchainController');

// Create a new blood packet ASA
router.post('/asa/create', BlockchainController.createASA);

// Mint a new blood packet
router.post('/mint', BlockchainController.mintBloodPacket);

// Update blood packet telemetry
router.post('/update-telemetry', BlockchainController.updateTelemetry);

// Burn a blood packet
router.post('/burn', BlockchainController.burnBloodPacket);

// Get blood packet history
router.get('/history/:nftId', BlockchainController.getHistory);

module.exports = router;