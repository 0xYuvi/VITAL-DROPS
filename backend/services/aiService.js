// AI service for demand forecasting and inventory optimization
class AIService {
  constructor() {
    // In a real implementation, this would connect to ML models
    this.demandHistory = [];
    this.inventoryLevels = {};
  }

  // Predict blood demand for the next period
  predictDemand(bloodType, days = 7) {
    // In a real implementation, this would use a trained ML model
    // For now, we'll simulate predictions based on historical data
    
    // Simple moving average prediction
    const recentData = this.demandHistory
      .filter(entry => entry.bloodType === bloodType)
      .slice(-30); // Last 30 days
    
    if (recentData.length === 0) {
      // If no history, return a default prediction
      return {
        bloodType,
        predictedUnits: 10,
        confidence: 0.5,
        period: `${days} days`
      };
    }
    
    // Calculate average daily demand
    const totalDemand = recentData.reduce((sum, entry) => sum + entry.units, 0);
    const averageDailyDemand = totalDemand / (recentData.length || 1);
    
    // Add some randomness for realism
    const variance = 0.2; // 20% variance
    const randomFactor = 1 + (Math.random() * variance * 2 - variance);
    
    const predictedUnits = Math.round(averageDailyDemand * days * randomFactor);
    
    return {
      bloodType,
      predictedUnits: Math.max(1, predictedUnits), // At least 1 unit
      confidence: 0.7 + Math.random() * 0.2, // 70-90% confidence
      period: `${days} days`,
      basedOnDays: recentData.length
    };
  }

  // Optimize inventory levels
  optimizeInventory(currentInventory) {
    const recommendations = {};
    
    for (const [bloodType, units] of Object.entries(currentInventory)) {
      // Get demand prediction for next 7 days
      const prediction = this.predictDemand(bloodType, 7);
      
      // Simple inventory policy: maintain 1.5x the predicted demand
      const recommendedLevel = Math.round(prediction.predictedUnits * 1.5);
      
      recommendations[bloodType] = {
        current: units,
        recommended: recommendedLevel,
        action: units < recommendedLevel ? 'order' : units > recommendedLevel * 2 ? 'donate' : 'maintain',
        shortfall: Math.max(0, recommendedLevel - units),
        excess: Math.max(0, units - recommendedLevel * 2)
      };
    }
    
    return recommendations;
  }

  // Match donors with recipients based on compatibility and proximity
  matchDonorRecipient(donor, recipients, maxDistanceKm = 50) {
    // Filter recipients by blood compatibility
    const compatibleRecipients = recipients.filter(recipient => 
      this.isBloodCompatible(donor.bloodType, recipient.bloodType)
    );
    
    // If donor has location data, sort by proximity
    if (donor.location && compatibleRecipients.length > 0) {
      compatibleRecipients.sort((a, b) => {
        const distanceA = this.calculateDistance(donor.location, a.location);
        const distanceB = this.calculateDistance(donor.location, b.location);
        return distanceA - distanceB;
      });
      
      // Filter by maximum distance
      return compatibleRecipients.filter(recipient => 
        this.calculateDistance(donor.location, recipient.location) <= maxDistanceKm
      );
    }
    
    return compatibleRecipients;
  }

  // Check blood type compatibility
  isBloodCompatible(donorType, recipientType) {
    const compatibilityMap = {
      'O-': ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
      'O+': ['O+', 'A+', 'B+', 'AB+'],
      'A-': ['A-', 'A+', 'AB-', 'AB+'],
      'A+': ['A+', 'AB+'],
      'B-': ['B-', 'B+', 'AB-', 'AB+'],
      'B+': ['B+', 'AB+'],
      'AB-': ['AB-', 'AB+'],
      'AB+': ['AB+']
    };
    
    return compatibilityMap[donorType]?.includes(recipientType) || false;
  }

  // Calculate distance between two locations (simplified)
  calculateDistance(loc1, loc2) {
    // In a real implementation, this would use a proper geospatial calculation
    // For now, we'll return a random distance for demonstration
    return Math.random() * 100; // 0-100 km
  }

  // Add demand data for training the model
  addDemandData(bloodType, units, date = new Date()) {
    this.demandHistory.push({
      bloodType,
      units,
      date
    });
    
    // Keep only last 365 days of data
    if (this.demandHistory.length > 365) {
      this.demandHistory.shift();
    }
  }
}

module.exports = AIService;