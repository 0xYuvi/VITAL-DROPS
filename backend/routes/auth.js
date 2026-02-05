const express = require('express');
const router = express.Router();

// Mock authentication routes for development
// In a production environment, these would integrate with a proper authentication system

// Login endpoint
router.post('/login', (req, res) => {
  const { email, password, userType } = req.body;
  
  // Simple validation
  if (!email || !password || !userType) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email, password, and user type are required' 
    });
  }
  
  // Mock authentication - in reality, you would verify credentials against a database
  // For demo purposes, we'll accept any non-empty credentials
  const users = {
    donor: { id: 1, name: 'John Doe', email: 'john@example.com' },
    hospital: { id: 2, name: 'City General Hospital', email: 'hospital@example.com' },
    recipient: { id: 3, name: 'Jane Smith', email: 'jane@example.com' }
  };
  
  const user = users[userType];
  
  if (user) {
    // Generate a mock token (in production, use JWT or similar)
    const token = `mock-token-${Date.now()}-${Math.random()}`;
    
    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        type: userType
      }
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid user type'
    });
  }
});

// Register endpoint
router.post('/register', (req, res) => {
  const { name, email, password, userType } = req.body;
  
  // Simple validation
  if (!name || !email || !password || !userType) {
    return res.status(400).json({ 
      success: false, 
      message: 'Name, email, password, and user type are required' 
    });
  }
  
  // Mock registration - in reality, you would save to a database
  const newUser = {
    id: Date.now(), // Simple ID generation for demo
    name,
    email,
    type: userType
  };
  
  // Generate a mock token (in production, use JWT or similar)
  const token = `mock-token-${Date.now()}-${Math.random()}`;
  
  res.status(201).json({
    success: true,
    message: 'Registration successful',
    token,
    user: newUser
  });
});

// Logout endpoint
router.post('/logout', (req, res) => {
  // In a real implementation, you would invalidate the token
  res.json({
    success: true,
    message: 'Logout successful'
  });
});

module.exports = router;