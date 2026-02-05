const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['donor', 'hospital', 'recipient'],
    required: true
  },
  phone: {
    type: String
  },
  address: {
    street: String,
    city: { type: String, default: 'Pune' },
    state: { type: String, default: 'Maharashtra' },
    country: { type: String, default: 'India' },
    zipCode: String
  },
  bloodType: {
    type: String,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
  },
  dateOfBirth: {
    type: Date
  },
  lastDonation: {
    type: Date
  },
  donationCount: {
    type: Number,
    default: 0
  },
  medicalConditions: [{
    condition: String,
    diagnosedDate: Date
  }],
  verificationStatus: {
    type: String,
    enum: ['pending', 'verified', 'rejected'],
    default: 'pending'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);