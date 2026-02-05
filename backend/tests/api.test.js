const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');

// Import routes
const bloodPacketRoutes = require('../routes/bloodPackets');
const userRoutes = require('../routes/users');
const hospitalRoutes = require('../routes/hospitals');
const appointmentRoutes = require('../routes/appointments');
const emergencyRoutes = require('../routes/emergency');

// Create a test Express app
const app = express();
app.use(express.json());

// Use routes
app.use('/api/blood-packets', bloodPacketRoutes);
app.use('/api/users', userRoutes);
app.use('/api/hospitals', hospitalRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/emergency', emergencyRoutes);

// Mock auth middleware for testing
jest.mock('../middleware/auth', () => ({
  auth: (req, res, next) => {
    req.user = { userId: 'test-user-id', role: 'donor' };
    next();
  }
}));

describe('API Endpoints', () => {
  // Clear database before each test
  beforeEach(async () => {
    // Reset in-memory data before each test
    jest.resetModules();
  });

  // Close database connection after all tests
  afterAll(async () => {
    // Close any open connections
  });

  describe('Blood Packets API', () => {
    it('should return an empty array initially', async () => {
      const res = await request(app)
        .get('/api/blood-packets')
        .expect(200);
      
      expect(Array.isArray(res.body)).toBe(true);
    });

    it('should create a new blood packet with valid data', async () => {
      const newPacket = {
        bloodType: 'O+',
        donorId: 'DONOR_001',
        collectionTime: new Date().toISOString()
      };

      const res = await request(app)
        .post('/api/blood-packets')
        .send(newPacket)
        .expect(201);
      
      expect(res.body).toHaveProperty('id');
      expect(res.body.bloodType).toBe(newPacket.bloodType);
      expect(res.body.donorId).toBe(newPacket.donorId);
    });

    it('should return 400 for missing required fields', async () => {
      const invalidPacket = {
        bloodType: 'O+'
        // Missing donorId and collectionTime
      };

      const res = await request(app)
        .post('/api/blood-packets')
        .send(invalidPacket)
        .expect(400);
    });
  });

  describe('Users API', () => {
    it('should register a new user', async () => {
      const newUser = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        role: 'donor',
        bloodType: 'O+'
      };

      const res = await request(app)
        .post('/api/users/register')
        .send(newUser)
        .expect(201);
      
      expect(res.body).toHaveProperty('name', newUser.name);
      expect(res.body).toHaveProperty('email', newUser.email);
      expect(res.body).toHaveProperty('role', newUser.role);
    });

    it('should login an existing user', async () => {
      const credentials = {
        email: 'test@example.com',
        password: 'password123'
      };

      const res = await request(app)
        .post('/api/users/login')
        .send(credentials)
        .expect(200);
      
      expect(res.body).toHaveProperty('token');
    });
  });

  describe('Hospitals API', () => {
    it('should register a new hospital', async () => {
      const newHospital = {
        name: 'Test Hospital',
        email: 'hospital@test.com',
        phone: '1234567890',
        address: {
          street: '123 Medical Street',
          city: 'Pune',
          state: 'Maharashtra'
        },
        licenseNumber: 'HOSP123'
      };

      const res = await request(app)
        .post('/api/hospitals')
        .send(newHospital)
        .expect(201);
      
      expect(res.body).toHaveProperty('name', newHospital.name);
      expect(res.body).toHaveProperty('email', newHospital.email);
    });
  });

  describe('Appointments API', () => {
    it('should create a new appointment', async () => {
      // First create a user and hospital for the appointment
      const newUser = {
        name: 'Test Donor',
        email: 'donor@test.com',
        password: 'password123',
        role: 'donor',
        bloodType: 'O+'
      };

      const newHospital = {
        name: 'Test Hospital',
        email: 'hospital2@test.com',
        phone: '1234567890',
        address: {
          street: '123 Medical Street',
          city: 'Pune',
          state: 'Maharashtra'
        },
        licenseNumber: 'HOSP456'
      };

      // Create appointment
      const newAppointment = {
        donorId: 'test-donor-id',
        hospitalId: 'test-hospital-id',
        appointmentDate: new Date().toISOString(),
        appointmentTime: '10:00',
        bloodType: 'O+'
      };

      const res = await request(app)
        .post('/api/appointments')
        .send(newAppointment)
        .expect(201);
      
      expect(res.body).toHaveProperty('donor');
      expect(res.body).toHaveProperty('hospital');
      expect(res.body.bloodType).toBe(newAppointment.bloodType);
    });
  });

  describe('Emergency Requests API', () => {
    it('should create a new emergency request', async () => {
      const newEmergency = {
        patientName: 'Test Patient',
        patientAge: 30,
        bloodType: 'O+',
        quantity: 2,
        hospitalId: 'test-hospital-id',
        urgency: 'high'
      };

      const res = await request(app)
        .post('/api/emergency')
        .send(newEmergency)
        .expect(201);
      
      expect(res.body).toHaveProperty('patientName', newEmergency.patientName);
      expect(res.body).toHaveProperty('bloodType', newEmergency.bloodType);
      expect(res.body).toHaveProperty('quantity', newEmergency.quantity);
    });
  });
});