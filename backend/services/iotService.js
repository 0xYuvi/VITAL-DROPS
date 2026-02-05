// IoT service for handling sensor data
class IoTService {
  constructor() {
    this.sensors = new Map(); // In-memory storage for sensor data
  }

  // Register a new sensor
  registerSensor(sensorId, sensorType, location) {
    this.sensors.set(sensorId, {
      id: sensorId,
      type: sensorType,
      location: location,
      data: [],
      lastUpdate: null
    });
    
    console.log(`Registered sensor: ${sensorId}`);
  }

  // Process incoming sensor data
  processSensorData(sensorId, data) {
    const sensor = this.sensors.get(sensorId);
    
    if (!sensor) {
      throw new Error(`Sensor ${sensorId} not registered`);
    }
    
    // Add timestamp to data
    const sensorData = {
      ...data,
      timestamp: new Date().toISOString()
    };
    
    // Store data
    sensor.data.push(sensorData);
    sensor.lastUpdate = new Date();
    
    // Keep only last 100 readings to prevent memory issues
    if (sensor.data.length > 100) {
      sensor.data.shift();
    }
    
    console.log(`Processed data from sensor ${sensorId}`);
    return sensorData;
  }

  // Get latest sensor data
  getLatestData(sensorId) {
    const sensor = this.sensors.get(sensorId);
    
    if (!sensor || sensor.data.length === 0) {
      return null;
    }
    
    return sensor.data[sensor.data.length - 1];
  }

  // Get all data for a sensor
  getAllData(sensorId) {
    const sensor = this.sensors.get(sensorId);
    
    if (!sensor) {
      return [];
    }
    
    return sensor.data;
  }

  // Check if temperature is within safe range
  checkTemperatureSafety(sensorId, threshold = { min: 2, max: 6 }) {
    const latestData = this.getLatestData(sensorId);
    
    if (!latestData || latestData.temperature === undefined) {
      return { safe: false, reason: 'No temperature data available' };
    }
    
    if (latestData.temperature < threshold.min) {
      return { safe: false, reason: 'Temperature too low', temperature: latestData.temperature };
    }
    
    if (latestData.temperature > threshold.max) {
      return { safe: false, reason: 'Temperature too high', temperature: latestData.temperature };
    }
    
    return { safe: true, temperature: latestData.temperature };
  }
}

module.exports = IoTService;