// API utility functions for communicating with the backend

const BACKEND_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';

// Blood packet operations
export const getBloodPackets = async () => {
  try {
    const response = await fetch(`${BACKEND_URL}/api/blood-packets`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching blood packets:', error);
    throw error;
  }
};

export const createBloodPacket = async (packetData) => {
  try {
    const response = await fetch(`${BACKEND_URL}/api/blood-packets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(packetData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error creating blood packet:', error);
    throw error;
  }
};

// IoT sensor data
export const sendSensorData = async (sensorId, data) => {
  try {
    const response = await fetch(`${BACKEND_URL}/api/sensor-data`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sensorId, data }),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error sending sensor data:', error);
    throw error;
  }
};

// AI services
export const getDemandPrediction = async (bloodType, days = 7) => {
  try {
    const response = await fetch(`${BACKEND_URL}/api/demand-prediction/${bloodType}?days=${days}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching demand prediction:', error);
    throw error;
  }
};

export const getInventoryRecommendations = async (inventory) => {
  try {
    const response = await fetch(`${BACKEND_URL}/api/inventory-optimization`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ inventory }),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error getting inventory recommendations:', error);
    throw error;
  }
};

// Blockchain services
export const mintBloodPacketNFT = async (bloodPacketData) => {
  try {
    const response = await fetch(`${BACKEND_URL}/api/mint-nft`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ bloodPacketData }),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error minting NFT:', error);
    throw error;
  }
};