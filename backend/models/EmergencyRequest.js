const mongoose = require('mongoose');

const emergencyRequestSchema = new mongoose.Schema({
  patientName: {
    type: String,
    required: true
  },
  patientAge: {
    type: Number,
    required: true
  },
  bloodType: {
    type: String,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  hospital: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hospital',
    required: true
  },
  requestingDoctor: {
    name: String,
    contact: String
  },
  urgency: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['pending', 'matched', 'in-progress', 'fulfilled', 'cancelled'],
    default: 'pending'
  },
  matchedDonor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  fulfillmentTime: {
    type: Date
  },
  location: {
    street: String,
    city: { type: String, default: 'Pune' },
    state: { type: String, default: 'Maharashtra' },
    country: { type: String, default: 'India' },
    zipCode: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('EmergencyRequest', emergencyRequestSchema);