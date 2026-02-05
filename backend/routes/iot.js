const express = require('express');
const router = express.Router();

// Mock IoT routes for development
// In a production environment, these would integrate with actual IoT devices

// Get sensor data
router.get('/sensors/:sensorId', (req, res) => {
  const { sensorId } = req.params;
  
  // Mock sensor data
  const sensorData = {
    id: sensorId,
    type: 'temperature',
    value: (Math.random() * 10 + 2), // Random temperature between 2-12°C
    unit: '°C',
    timestamp: new Date().toISOString(),
    location: 'Refrigerator Unit 1'
  };
  
  res.json({
    success: true,
    data: sensorData
  });
});

// Get historical sensor data
router.get('/sensors/:sensorId/history', (req, res) => {
  const { sensorId } = req.params;
  const { hours = 24 } = req.query;
  
  // Generate mock historical data
  const history = [];
  const now = Date.now();
  const interval = 3600000; // 1 hour in milliseconds
  const count = parseInt(hours);
  
  for (let i = count; i >= 0; i--) {
    history.push({
      timestamp: new Date(now - (i * interval)).toISOString(),
      value: (Math.random() * 10 + 2), // Random temperature between 2-12°C
      unit: '°C'
    });
  }
  
  res.json({
    success: true,
    data: {
      sensorId,
      history
    }
  });
});

// Alert endpoints
router.get('/alerts', (req, res) => {
  // Mock alerts
  const alerts = [
    {
      id: 1,
      type: 'temperature',
      severity: 'warning',
      message: 'Temperature rising above optimal range',
      sensorId: 'temp-001',
      timestamp: new Date(Date.now() - 3600000).toISOString() // 1 hour ago
    },
    {
      id: 2,
      type: 'humidity',
      severity: 'critical',
      message: 'Humidity levels critical',
      sensorId: 'humidity-002',
      timestamp: new Date(Date.now() - 7200000).toISOString() // 2 hours ago
    }
  ];
  
  res.json({
    success: true,
    data: alerts
  });
});

module.exports = router;