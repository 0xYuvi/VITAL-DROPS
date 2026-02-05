// Script to seed the database with sample data

const mongoose = require('mongoose');
const User = require('../models/User');
const Hospital = require('../models/Hospital');
const BloodPacket = require('../models/BloodPacket');

// Connect to database
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/vitaldrops', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', async () => {
  console.log('Connected to MongoDB');
  
  try {
    // Clear existing data
    await User.deleteMany({});
    await Hospital.deleteMany({});
    await BloodPacket.deleteMany({});
    
    console.log('Cleared existing data');
    
    // Create sample users (donors)
    const donors = [
      {
        name: 'Rajesh Kumar',
        email: 'rajesh@example.com',
        password: 'password123',
        role: 'donor',
        phone: '9876543210',
        address: {
          street: '123 MG Road',
          city: 'Pune',
          state: 'Maharashtra',
          country: 'India',
          zipCode: '411001'
        },
        bloodType: 'O+',
        dateOfBirth: new Date('1990-05-15'),
        lastDonation: new Date('2023-01-15'),
        donationCount: 5
      },
      {
        name: 'Priya Sharma',
        email: 'priya@example.com',
        password: 'password123',
        role: 'donor',
        phone: '9876543211',
        address: {
          street: '456 FC Road',
          city: 'Pune',
          state: 'Maharashtra',
          country: 'India',
          zipCode: '411002'
        },
        bloodType: 'A+',
        dateOfBirth: new Date('1985-08-22'),
        lastDonation: new Date('2023-02-20'),
        donationCount: 3
      },
      {
        name: 'Amit Patel',
        email: 'amit@example.com',
        password: 'password123',
        role: 'donor',
        phone: '9876543212',
        address: {
          street: '789 JM Road',
          city: 'Pune',
          state: 'Maharashtra',
          country: 'India',
          zipCode: '411003'
        },
        bloodType: 'B+',
        dateOfBirth: new Date('1992-12-10'),
        lastDonation: null,
        donationCount: 0
      }
    ];
    
    const savedDonors = await User.insertMany(donors);
    console.log(`Created ${savedDonors.length} donors`);
    
    // Create sample hospitals
    const hospitals = [
      {
        name: 'Sahyadri Hospital',
        email: 'info@sahyadri.com',
        phone: '020-1234567',
        address: {
          street: 'Unit No. 101, Plot No. 47-A/1',
          city: 'Pune',
          state: 'Maharashtra',
          country: 'India',
          zipCode: '411004'
        },
        licenseNumber: 'HOSP001',
        contactPerson: {
          name: 'Dr. Suresh Deshmukh',
          phone: '020-1234568',
          email: 'dr.deshmukh@sahyadri.com'
        },
        inventory: [
          { bloodType: 'O+', quantity: 15 },
          { bloodType: 'O-', quantity: 5 },
          { bloodType: 'A+', quantity: 12 },
          { bloodType: 'A-', quantity: 3 },
          { bloodType: 'B+', quantity: 10 },
          { bloodType: 'B-', quantity: 2 },
          { bloodType: 'AB+', quantity: 7 },
          { bloodType: 'AB-', quantity: 1 }
        ]
      },
      {
        name: 'Ruby Hall Clinic',
        email: 'info@rubyhall.com',
        phone: '020-2345678',
        address: {
          street: '40, Sassoon Road',
          city: 'Pune',
          state: 'Maharashtra',
          country: 'India',
          zipCode: '411001'
        },
        licenseNumber: 'HOSP002',
        contactPerson: {
          name: 'Dr. Meera Joshi',
          phone: '020-2345679',
          email: 'dr.joshi@rubyhall.com'
        },
        inventory: [
          { bloodType: 'O+', quantity: 20 },
          { bloodType: 'O-', quantity: 8 },
          { bloodType: 'A+', quantity: 18 },
          { bloodType: 'A-', quantity: 5 },
          { bloodType: 'B+', quantity: 15 },
          { bloodType: 'B-', quantity: 4 },
          { bloodType: 'AB+', quantity: 10 },
          { bloodType: 'AB-', quantity: 2 }
        ]
      }
    ];
    
    const savedHospitals = await Hospital.insertMany(hospitals);
    console.log(`Created ${savedHospitals.length} hospitals`);
    
    // Create sample blood packets
    const bloodPackets = [
      {
        bloodType: 'O+',
        donorId: savedDonors[0]._id,
        collectionTime: new Date('2023-03-01T10:00:00Z'),
        expiryTime: new Date('2023-04-12T10:00:00Z'),
        status: 'available',
        location: 'Sahyadri Hospital',
        temperature: 4.2
      },
      {
        bloodType: 'A+',
        donorId: savedDonors[1]._id,
        collectionTime: new Date('2023-03-02T11:00:00Z'),
        expiryTime: new Date('2023-04-13T11:00:00Z'),
        status: 'allocated',
        location: 'Ruby Hall Clinic',
        temperature: 3.8
      },
      {
        bloodType: 'B+',
        donorId: savedDonors[2]._id,
        collectionTime: new Date('2023-03-03T09:00:00Z'),
        expiryTime: new Date('2023-04-14T09:00:00Z'),
        status: 'available',
        location: 'Sahyadri Hospital',
        temperature: 4.0
      }
    ];
    
    const savedBloodPackets = await BloodPacket.insertMany(bloodPackets);
    console.log(`Created ${savedBloodPackets.length} blood packets`);
    
    console.log('\n=== Database seeding completed successfully ===');
    console.log('Sample data created:');
    console.log(`- ${savedDonors.length} donors`);
    console.log(`- ${savedHospitals.length} hospitals`);
    console.log(`- ${savedBloodPackets.length} blood packets`);
    
    // Close connection
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding database:', error);
    mongoose.connection.close();
  }
});