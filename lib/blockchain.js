// Blockchain API utility functions
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001/api';

// Create a new blood packet ASA
export async function createBloodPacketASA() {
  try {
    const response = await fetch(`${API_BASE_URL}/blockchain/asa/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error creating ASA:', error);
    throw error;
  }
}

// Mint a new blood packet
export async function mintBloodPacket(bloodPacketData) {
  try {
    const response = await fetch(`${API_BASE_URL}/blockchain/mint`, {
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
    console.error('Error minting blood packet:', error);
    throw error;
  }
}

// Update blood packet telemetry
export async function updateBloodPacketTelemetry(nftId, telemetryData) {
  try {
    const response = await fetch(`${API_BASE_URL}/blockchain/update-telemetry`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ nftId, telemetryData }),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error updating telemetry:', error);
    throw error;
  }
}

// Burn a blood packet
export async function burnBloodPacket(nftId) {
  try {
    const response = await fetch(`${API_BASE_URL}/blockchain/burn`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ nftId }),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error burning blood packet:', error);
    throw error;
  }
}

// Get blood packet history
export async function getBloodPacketHistory(nftId) {
  try {
    const response = await fetch(`${API_BASE_URL}/blockchain/history/${nftId}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error retrieving history:', error);
    throw error;
  }
}