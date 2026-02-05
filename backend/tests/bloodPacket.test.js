const request = require('supertest');
const express = require('express');
const bloodPacketRoutes = require('../routes/bloodPackets');

// Create a test Express app
const app = express();
app.use(express.json());
app.use('/api/blood-packets', bloodPacketRoutes);

describe('Blood Packet API', () => {
  beforeEach(() => {
    // Reset in-memory data before each test
    jest.resetModules();
  });

  describe('GET /api/blood-packets', () => {
    it('should return an empty array initially', async () => {
      const res = await request(app)
        .get('/api/blood-packets')
        .expect(200);
      
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body).toHaveLength(0);
    });
  });

  describe('POST /api/blood-packets', () => {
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
      expect(res.body).toHaveProperty('createdAt');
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
      
      expect(res.body).toHaveProperty('error');
    });
  });
});