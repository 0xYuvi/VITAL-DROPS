# Vital Drops API Documentation

## Overview

This document provides detailed information about the Vital Drops backend API endpoints. The API follows REST principles and uses JSON for request and response bodies.

## Base URL

```
http://localhost:3001/api
```

## Authentication

Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Error Handling

The API uses standard HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

Error responses follow this format:
```json
{
  "error": "Error message"
}
```

## API Endpoints

### Authentication

#### Register a new user
```
POST /users/register
```

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "role": "donor|hospital|recipient",
  "phone": "string (optional)",
  "bloodType": "A+|A-|B+|B-|AB+|AB-|O+|O- (optional for donors)",
  "dateOfBirth": "ISO date string (optional)"
}
```

**Response:**
```json
{
  "_id": "string",
  "name": "string",
  "email": "string",
  "role": "string",
  "token": "string"
}
```

#### Login user
```
POST /users/login
```

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "_id": "string",
  "name": "string",
  "email": "string",
  "role": "string",
  "token": "string"
}
```

#### Get user profile
```
GET /users/profile
```

**Response:**
```json
{
  "_id": "string",
  "name": "string",
  "email": "string",
  "role": "string",
  "phone": "string",
  "address": {
    "street": "string",
    "city": "string",
    "state": "string",
    "country": "string",
    "zipCode": "string"
  },
  "bloodType": "string",
  "dateOfBirth": "ISO date string",
  "lastDonation": "ISO date string",
  "donationCount": "number",
  "medicalConditions": [
    {
      "condition": "string",
      "diagnosedDate": "ISO date string"
    }
  ],
  "verificationStatus": "pending|verified|rejected",
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

#### Update user profile
```
PUT /users/profile
```

**Request Body:**
```json
{
  "name": "string (optional)",
  "phone": "string (optional)",
  "bloodType": "string (optional)",
  "dateOfBirth": "ISO date string (optional)"
}
```

**Response:**
```json
{
  "_id": "string",
  "name": "string",
  "email": "string",
  "role": "string",
  "phone": "string",
  "address": {
    "street": "string",
    "city": "string",
    "state": "string",
    "country": "string",
    "zipCode": "string"
  },
  "bloodType": "string",
  "dateOfBirth": "ISO date string",
  "lastDonation": "ISO date string",
  "donationCount": "number",
  "medicalConditions": [
    {
      "condition": "string",
      "diagnosedDate": "ISO date string"
    }
  ],
  "verificationStatus": "pending|verified|rejected",
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

### Blood Packets

#### Get all blood packets
```
GET /blood-packets
```

**Response:**
```json
[
  {
    "_id": "string",
    "bloodType": "string",
    "donorId": "string",
    "collectionTime": "ISO date string",
    "expiryTime": "ISO date string",
    "status": "available|allocated|in-transit|used|expired",
    "location": "string",
    "temperature": "number",
    "nftId": "string",
    "blockchainHash": "string",
    "createdAt": "ISO date string",
    "updatedAt": "ISO date string"
  }
]
```

#### Create a new blood packet
```
POST /blood-packets
```

**Request Body:**
```json
{
  "bloodType": "A+|A-|B+|B-|AB+|AB-|O+|O-",
  "donorId": "string",
  "collectionTime": "ISO date string",
  "expiryTime": "ISO date string (optional)",
  "location": "string (optional)",
  "temperature": "number (optional)",
  "nftId": "string (optional)"
}
```

**Response:**
```json
{
  "_id": "string",
  "bloodType": "string",
  "donorId": "string",
  "collectionTime": "ISO date string",
  "expiryTime": "ISO date string",
  "status": "available|allocated|in-transit|used|expired",
  "location": "string",
  "temperature": "number",
  "nftId": "string",
  "blockchainHash": "string",
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

#### Update a blood packet
```
PUT /blood-packets/:id
```

**Request Body:**
```json
{
  "status": "available|allocated|in-transit|used|expired (optional)",
  "location": "string (optional)",
  "temperature": "number (optional)",
  "nftId": "string (optional)"
}
```

**Response:**
```json
{
  "_id": "string",
  "bloodType": "string",
  "donorId": "string",
  "collectionTime": "ISO date string",
  "expiryTime": "ISO date string",
  "status": "available|allocated|in-transit|used|expired",
  "location": "string",
  "temperature": "number",
  "nftId": "string",
  "blockchainHash": "string",
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

### Hospitals

#### Register a new hospital
```
POST /hospitals
```

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "address": {
    "street": "string",
    "city": "string (default: Pune)",
    "state": "string (default: Maharashtra)",
    "country": "string (default: India)",
    "zipCode": "string"
  },
  "licenseNumber": "string",
  "contactPerson": {
    "name": "string",
    "phone": "string",
    "email": "string"
  }
}
```

**Response:**
```json
{
  "_id": "string",
  "name": "string",
  "email": "string",
  "phone": "string",
  "address": {
    "street": "string",
    "city": "string",
    "state": "string",
    "country": "string",
    "zipCode": "string"
  },
  "licenseNumber": "string",
  "contactPerson": {
    "name": "string",
    "phone": "string",
    "email": "string"
  },
  "inventory": [],
  "emergencyContacts": [],
  "verificationStatus": "pending|verified|rejected",
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

#### Get all hospitals
```
GET /hospitals
```

**Response:**
```json
[
  {
    "_id": "string",
    "name": "string",
    "email": "string",
    "phone": "string",
    "address": {
      "street": "string",
      "city": "string",
      "state": "string",
      "country": "string",
      "zipCode": "string"
    },
    "licenseNumber": "string",
    "contactPerson": {
      "name": "string",
      "phone": "string",
      "email": "string"
    },
    "inventory": [],
    "emergencyContacts": [],
    "verificationStatus": "pending|verified|rejected",
    "createdAt": "ISO date string",
    "updatedAt": "ISO date string"
  }
]
```

#### Get hospital by ID
```
GET /hospitals/:id
```

**Response:**
```json
{
  "_id": "string",
  "name": "string",
  "email": "string",
  "phone": "string",
  "address": {
    "street": "string",
    "city": "string",
    "state": "string",
    "country": "string",
    "zipCode": "string"
  },
  "licenseNumber": "string",
  "contactPerson": {
    "name": "string",
    "phone": "string",
    "email": "string"
  },
  "inventory": [
    {
      "bloodType": "string",
      "quantity": "number",
      "lastUpdated": "ISO date string"
    }
  ],
  "emergencyContacts": [],
  "verificationStatus": "pending|verified|rejected",
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

#### Update hospital
```
PUT /hospitals/:id
```

**Request Body:**
```json
{
  "name": "string (optional)",
  "email": "string (optional)",
  "phone": "string (optional)",
  "address": {
    "street": "string (optional)",
    "city": "string (optional)",
    "state": "string (optional)",
    "country": "string (optional)",
    "zipCode": "string (optional)"
  },
  "licenseNumber": "string (optional)",
  "contactPerson": {
    "name": "string (optional)",
    "phone": "string (optional)",
    "email": "string (optional)"
  },
  "inventory": [] (optional)
}
```

**Response:**
```json
{
  "_id": "string",
  "name": "string",
  "email": "string",
  "phone": "string",
  "address": {
    "street": "string",
    "city": "string",
    "state": "string",
    "country": "string",
    "zipCode": "string"
  },
  "licenseNumber": "string",
  "contactPerson": {
    "name": "string",
    "phone": "string",
    "email": "string"
  },
  "inventory": [],
  "emergencyContacts": [],
  "verificationStatus": "pending|verified|rejected",
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

#### Update hospital inventory
```
PUT /hospitals/:id/inventory
```

**Request Body:**
```json
{
  "bloodType": "A+|A-|B+|B-|AB+|AB-|O+|O-",
  "quantity": "number"
}
```

**Response:**
```json
{
  "_id": "string",
  "name": "string",
  "email": "string",
  "phone": "string",
  "address": {
    "street": "string",
    "city": "string",
    "state": "string",
    "country": "string",
    "zipCode": "string"
  },
  "licenseNumber": "string",
  "contactPerson": {
    "name": "string",
    "phone": "string",
    "email": "string"
  },
  "inventory": [
    {
      "bloodType": "string",
      "quantity": "number",
      "lastUpdated": "ISO date string"
    }
  ],
  "emergencyContacts": [],
  "verificationStatus": "pending|verified|rejected",
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

### Appointments

#### Create a new appointment
```
POST /appointments
```

**Request Body:**
```json
{
  "donorId": "string",
  "hospitalId": "string",
  "appointmentDate": "ISO date string",
  "appointmentTime": "string (HH:MM format)",
  "bloodType": "A+|A-|B+|B-|AB+|AB-|O+|O-",
  "notes": "string (optional)"
}
```

**Response:**
```json
{
  "_id": "string",
  "donor": {
    "_id": "string",
    "name": "string",
    "email": "string",
    "bloodType": "string"
  },
  "hospital": {
    "_id": "string",
    "name": "string",
    "email": "string"
  },
  "appointmentDate": "ISO date string",
  "appointmentTime": "string",
  "bloodType": "string",
  "status": "scheduled|completed|cancelled|no-show",
  "notes": "string",
  "donationConfirmed": "boolean",
  "confirmationTime": "ISO date string",
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

#### Get all appointments
```
GET /appointments
```

**Response:**
```json
[
  {
    "_id": "string",
    "donor": {
      "_id": "string",
      "name": "string",
      "email": "string",
      "bloodType": "string"
    },
    "hospital": {
      "_id": "string",
      "name": "string",
      "email": "string"
    },
    "appointmentDate": "ISO date string",
    "appointmentTime": "string",
    "bloodType": "string",
    "status": "scheduled|completed|cancelled|no-show",
    "notes": "string",
    "donationConfirmed": "boolean",
    "confirmationTime": "ISO date string",
    "createdAt": "ISO date string",
    "updatedAt": "ISO date string"
  }
]
```

#### Get appointment by ID
```
GET /appointments/:id
```

**Response:**
```json
{
  "_id": "string",
  "donor": {
    "_id": "string",
    "name": "string",
    "email": "string",
    "bloodType": "string"
  },
  "hospital": {
    "_id": "string",
    "name": "string",
    "email": "string"
  },
  "appointmentDate": "ISO date string",
  "appointmentTime": "string",
  "bloodType": "string",
  "status": "scheduled|completed|cancelled|no-show",
  "notes": "string",
  "donationConfirmed": "boolean",
  "confirmationTime": "ISO date string",
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

#### Update appointment
```
PUT /appointments/:id
```

**Request Body:**
```json
{
  "status": "scheduled|completed|cancelled|no-show (optional)",
  "donationConfirmed": "boolean (optional)",
  "confirmationTime": "ISO date string (optional)"
}
```

**Response:**
```json
{
  "_id": "string",
  "donor": {
    "_id": "string",
    "name": "string",
    "email": "string",
    "bloodType": "string"
  },
  "hospital": {
    "_id": "string",
    "name": "string",
    "email": "string"
  },
  "appointmentDate": "ISO date string",
  "appointmentTime": "string",
  "bloodType": "string",
  "status": "scheduled|completed|cancelled|no-show",
  "notes": "string",
  "donationConfirmed": "boolean",
  "confirmationTime": "ISO date string",
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

#### Get appointments by donor
```
GET /appointments/donor/:donorId
```

**Response:**
```json
[
  {
    "_id": "string",
    "hospital": {
      "_id": "string",
      "name": "string",
      "email": "string"
    },
    "appointmentDate": "ISO date string",
    "appointmentTime": "string",
    "bloodType": "string",
    "status": "scheduled|completed|cancelled|no-show",
    "notes": "string",
    "donationConfirmed": "boolean",
    "confirmationTime": "ISO date string",
    "createdAt": "ISO date string",
    "updatedAt": "ISO date string"
  }
]
```

#### Get appointments by hospital
```
GET /appointments/hospital/:hospitalId
```

**Response:**
```json
[
  {
    "_id": "string",
    "donor": {
      "_id": "string",
      "name": "string",
      "email": "string",
      "bloodType": "string"
    },
    "appointmentDate": "ISO date string",
    "appointmentTime": "string",
    "bloodType": "string",
    "status": "scheduled|completed|cancelled|no-show",
    "notes": "string",
    "donationConfirmed": "boolean",
    "confirmationTime": "ISO date string",
    "createdAt": "ISO date string",
    "updatedAt": "ISO date string"
  }
]
```

### Emergency Requests

#### Create a new emergency request
```
POST /emergency
```

**Request Body:**
```json
{
  "patientName": "string",
  "patientAge": "number",
  "bloodType": "A+|A-|B+|B-|AB+|AB-|O+|O-",
  "quantity": "number",
  "hospitalId": "string",
  "requestingDoctor": {
    "name": "string",
    "contact": "string"
  },
  "urgency": "low|medium|high|critical",
  "location": {
    "street": "string",
    "city": "string (default: Pune)",
    "state": "string (default: Maharashtra)",
    "country": "string (default: India)",
    "zipCode": "string"
  }
}
```

**Response:**
```json
{
  "_id": "string",
  "patientName": "string",
  "patientAge": "number",
  "bloodType": "string",
  "quantity": "number",
  "hospital": {
    "_id": "string",
    "name": "string",
    "email": "string"
  },
  "requestingDoctor": {
    "name": "string",
    "contact": "string"
  },
  "urgency": "low|medium|high|critical",
  "status": "pending|matched|in-progress|fulfilled|cancelled",
  "matchedDonor": "string",
  "fulfillmentTime": "ISO date string",
  "location": {
    "street": "string",
    "city": "string",
    "state": "string",
    "country": "string",
    "zipCode": "string"
  },
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

#### Get all emergency requests
```
GET /emergency
```

**Response:**
```json
[
  {
    "_id": "string",
    "patientName": "string",
    "patientAge": "number",
    "bloodType": "string",
    "quantity": "number",
    "hospital": {
      "_id": "string",
      "name": "string",
      "email": "string"
    },
    "requestingDoctor": {
      "name": "string",
      "contact": "string"
    },
    "urgency": "low|medium|high|critical",
    "status": "pending|matched|in-progress|fulfilled|cancelled",
    "matchedDonor": {
      "_id": "string",
      "name": "string",
      "email": "string",
      "bloodType": "string"
    },
    "fulfillmentTime": "ISO date string",
    "location": {
      "street": "string",
      "city": "string",
      "state": "string",
      "country": "string",
      "zipCode": "string"
    },
    "createdAt": "ISO date string",
    "updatedAt": "ISO date string"
  }
]
```

#### Get emergency request by ID
```
GET /emergency/:id
```

**Response:**
```json
{
  "_id": "string",
  "patientName": "string",
  "patientAge": "number",
  "bloodType": "string",
  "quantity": "number",
  "hospital": {
    "_id": "string",
    "name": "string",
    "email": "string"
  },
  "requestingDoctor": {
    "name": "string",
    "contact": "string"
  },
  "urgency": "low|medium|high|critical",
  "status": "pending|matched|in-progress|fulfilled|cancelled",
  "matchedDonor": {
    "_id": "string",
    "name": "string",
    "email": "string",
    "bloodType": "string"
  },
  "fulfillmentTime": "ISO date string",
  "location": {
    "street": "string",
    "city": "string",
    "state": "string",
    "country": "string",
    "zipCode": "string"
  },
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

#### Update emergency request
```
PUT /emergency/:id
```

**Request Body:**
```json
{
  "status": "pending|matched|in-progress|fulfilled|cancelled (optional)",
  "matchedDonor": "string (optional)",
  "fulfillmentTime": "ISO date string (optional)"
}
```

**Response:**
```json
{
  "_id": "string",
  "patientName": "string",
  "patientAge": "number",
  "bloodType": "string",
  "quantity": "number",
  "hospital": {
    "_id": "string",
    "name": "string",
    "email": "string"
  },
  "requestingDoctor": {
    "name": "string",
    "contact": "string"
  },
  "urgency": "low|medium|high|critical",
  "status": "pending|matched|in-progress|fulfilled|cancelled",
  "matchedDonor": {
    "_id": "string",
    "name": "string",
    "email": "string",
    "bloodType": "string"
  },
  "fulfillmentTime": "ISO date string",
  "location": {
    "street": "string",
    "city": "string",
    "state": "string",
    "country": "string",
    "zipCode": "string"
  },
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

#### Match donors to emergency request
```
POST /emergency/:id/match
```

**Response:**
```json
{
  "requestId": "string",
  "requiredBloodType": "string",
  "requiredQuantity": "number",
  "compatibleDonors": [
    {
      "id": "string",
      "name": "string",
      "email": "string",
      "lastDonation": "ISO date string",
      "donationCount": "number"
    }
  ],
  "matchCount": "number"
}
```

### IoT Sensors

#### Process sensor data
```
POST /sensor-data
```

**Request Body:**
```json
{
  "sensorId": "string",
  "data": {
    "temperature": "number (optional)",
    "humidity": "number (optional)",
    "latitude": "number (optional)",
    "longitude": "number (optional)",
    "speed": "number (optional)"
  }
}
```

**Response:**
```json
{
  "message": "Sensor data processed successfully",
  "data": {
    "temperature": "number",
    "humidity": "number",
    "latitude": "number",
    "longitude": "number",
    "speed": "number",
    "timestamp": "ISO date string"
  }
}
```

### AI Services

#### Get demand prediction
```
GET /demand-prediction/:bloodType?days=:number
```

**Response:**
```json
{
  "bloodType": "string",
  "predictedUnits": "number",
  "confidence": "number",
  "period": "string",
  "basedOnDays": "number"
}
```

#### Get inventory recommendations
```
POST /inventory-optimization
```

**Request Body:**
```json
{
  "inventory": {
    "A+": "number",
    "A-": "number",
    "B+": "number",
    "B-": "number",
    "AB+": "number",
    "AB-": "number",
    "O+": "number",
    "O-": "number"
  }
}
```

**Response:**
```json
{
  "recommendations": {
    "A+": {
      "current": "number",
      "recommended": "number",
      "action": "order|maintain|donate",
      "shortfall": "number",
      "excess": "number"
    },
    // ... other blood types
  }
}
```

### Blockchain

#### Mint NFT for blood packet
```
POST /mint-nft
```

**Request Body:**
```json
{
  "bloodPacketData": {
    "bloodType": "string",
    "donorId": "string",
    "collectionTime": "ISO date string",
    // ... other blood packet properties
  }
}
```

**Response:**
```json
{
  "nftId": "string",
  "transactionHash": "string",
  "metadata": {
    // ... blood packet data
  }
}
```