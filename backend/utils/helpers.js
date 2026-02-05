// Utility functions for the Vital Drops backend

// Generate a unique ID
const generateUniqueId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Format date for display
const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Calculate age from date of birth
const calculateAge = (dateOfBirth) => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
};

// Check if donor is eligible to donate (minimum 3 months since last donation)
const isEligibleToDonate = (lastDonation) => {
  if (!lastDonation) return true;
  
  const lastDonationDate = new Date(lastDonation);
  const today = new Date();
  const diffTime = Math.abs(today - lastDonationDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays >= 90; // 90 days = 3 months
};

// Validate blood type
const isValidBloodType = (bloodType) => {
  const validTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  return validTypes.includes(bloodType);
};

// Get compatible blood types for donation
const getCompatibleBloodTypes = (bloodType) => {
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
  
  return compatibilityMap[bloodType] || [];
};

// Calculate distance between two locations (simplified)
const calculateDistance = (loc1, loc2) => {
  // In a real implementation, this would use a proper geospatial calculation
  // For now, we'll return a random distance for demonstration
  return Math.random() * 100; // 0-100 km
};

module.exports = {
  generateUniqueId,
  formatDate,
  calculateAge,
  isEligibleToDonate,
  isValidBloodType,
  getCompatibleBloodTypes,
  calculateDistance
};