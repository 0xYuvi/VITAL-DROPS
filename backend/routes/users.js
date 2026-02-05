const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile
} = require('../controllers/userController');
const { auth } = require('../middleware/auth');

// POST /api/users/register - Register a new user
router.post('/register', registerUser);

// POST /api/users/login - Authenticate user
router.post('/login', loginUser);

// GET /api/users/profile - Get user profile
router.get('/profile', auth, getUserProfile);

// PUT /api/users/profile - Update user profile
router.put('/profile', auth, updateUserProfile);

module.exports = router;