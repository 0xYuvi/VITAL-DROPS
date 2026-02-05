const express = require('express');
const router = express.Router();

// Mock AI routes for development
// In a production environment, these would integrate with actual AI models

// Get demand forecast
router.get('/forecast/demand', (req, res) => {
  const { days = 7 } = req.query;
  
  // Generate mock forecast data
  const forecast = [];
  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  
  for (let i = 0; i < parseInt(days); i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    
    forecast.push({
      date: date.toISOString().split('T')[0],
      bloodTypes: bloodTypes.map(type => ({
        type,
        predictedDemand: Math.floor(Math.random() * 50) + 10, // 10-60 units
        confidence: Math.random() * 0.3 + 0.7 // 70-100% confidence
      }))
    });
  }
  
  res.json({
    success: true,
    data: {
      forecast,
      generatedAt: new Date().toISOString()
    }
  });
});

// Get inventory recommendations
router.get('/recommendations/inventory', (req, res) => {
  // Mock recommendations
  const recommendations = [
    {
      bloodType: 'O+',
      currentStock: 25,
      recommendedStock: 40,
      action: 'Order 15 units',
      priority: 'high'
    },
    {
      bloodType: 'AB-',
      currentStock: 5,
      recommendedStock: 10,
      action: 'Order 5 units',
      priority: 'medium'
    },
    {
      bloodType: 'B+',
      currentStock: 35,
      recommendedStock: 30,
      action: 'Stock level adequate',
      priority: 'low'
    }
  ];
  
  res.json({
    success: true,
    data: {
      recommendations,
      lastUpdated: new Date().toISOString()
    }
  });
});

// Get donor matching suggestions
router.get('/matching/donors', (req, res) => {
  const { bloodType, urgency } = req.query;
  
  // Mock donor matches
  const donors = [
    {
      id: 1,
      name: 'John Smith',
      bloodType: 'O+',
      lastDonation: '2025-10-15',
      eligibility: 'Eligible',
      contact: 'john@example.com',
      score: 0.95
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      bloodType: 'O+',
      lastDonation: '2025-09-22',
      eligibility: 'Eligible',
      contact: 'sarah@example.com',
      score: 0.87
    }
  ];
  
  res.json({
    success: true,
    data: {
      donors: donors.filter(d => !bloodType || d.bloodType === bloodType),
      totalCount: 2
    }
  });
});

module.exports = router;