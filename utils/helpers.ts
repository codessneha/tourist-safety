import { COLORS, SAFETY_THRESHOLDS, SPACING } from './constants';

// Safety Score Utilities
export const getSafetyLevel = (score: number) => {
  if (score >= SAFETY_THRESHOLDS.EXCELLENT) return 'Excellent';
  if (score >= SAFETY_THRESHOLDS.GOOD) return 'Good';
  if (score >= SAFETY_THRESHOLDS.FAIR) return 'Fair';
  if (score >= SAFETY_THRESHOLDS.POOR) return 'Poor';
  return 'Critical';
};

export const getSafetyColor = (score: number) => {
  if (score >= SAFETY_THRESHOLDS.EXCELLENT) return COLORS.safe;
  if (score >= SAFETY_THRESHOLDS.GOOD) return COLORS.success;
  if (score >= SAFETY_THRESHOLDS.FAIR) return COLORS.warning;
  if (score >= SAFETY_THRESHOLDS.POOR) return COLORS.danger;
  return COLORS.critical;
};

export const getRiskColor = (riskLevel: number) => {
  switch (riskLevel) {
    case 1: return COLORS.safe;
    case 2: return COLORS.success;
    case 3: return COLORS.warning;
    case 4: return COLORS.danger;
    case 5: return COLORS.critical;
    default: return COLORS.secondary;
  }
};

// Date and Time Utilities
export const formatTime = (timestamp: string | Date) => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
};

export const formatDateTime = (timestamp: string | Date) => {
  const date = new Date(timestamp);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const isNightTime = (timestamp?: string | Date) => {
  const date = timestamp ? new Date(timestamp) : new Date();
  const hour = date.getHours();
  return hour >= 22 || hour <= 6;
};

// Location Utilities
export const formatCoordinates = (lat: number, lon: number, precision = 6) => {
  return `${lat.toFixed(precision)}, ${lon.toFixed(precision)}`;
};

export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export const formatDistance = (distanceKm: number) => {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)}m`;
  }
  return `${distanceKm.toFixed(1)}km`;
};

const toRadians = (degrees: number) => degrees * (Math.PI / 180);

// String Utilities
export const truncateText = (text: string, maxLength: number) => {
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};

export const capitalizeFirst = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const generateId = (prefix = 'TID') => {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `${prefix}${year}${random}`;
};

// Validation Utilities
export const validateEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string) => {
  // Indian phone number validation
  const phoneRegex = /^(\+91)?[6-9]\d{9}$/;
  return phoneRegex.test(phone.replace(/\s+/g, ''));
};

export const validatePassport = (passport: string) => {
  // Basic passport validation (can be enhanced based on specific requirements)
  const passportRegex = /^[A-Z]{1,2}[0-9]{6,9}$/;
  return passportRegex.test(passport.replace(/\s+/g, ''));
};

// Safety Utilities
export const calculateSafetyScore = (factors: {
  locationRisk: number;
  weather: number;
  timeOfDay: number;
  groupSize: number;
  routeDeviation: number;
  connectivity: number;
}) => {
  const weights = {
    locationRisk: 0.3,
    weather: 0.2,
    timeOfDay: 0.15,
    groupSize: 0.15,
    routeDeviation: 0.1,
    connectivity: 0.1,
  };

  let score = 0;
  Object.entries(factors).forEach(([key, value]) => {
    score += value * (weights[key as keyof typeof weights] || 0);
  });

  return Math.max(0, Math.min(100, Math.round(score)));
};

export const getRecommendations = (safetyScore: number, context: any = {}) => {
  const recommendations: string[] = [];

  if (safetyScore < 40) {
    recommendations.push('Consider returning to a safe area immediately');
    recommendations.push('Contact emergency services if needed');
  }

  if (safetyScore < 60) {
    recommendations.push('Stay alert and avoid isolated areas');
    recommendations.push('Keep emergency contacts readily available');
  }

  if (isNightTime()) {
    recommendations.push('Stay in well-lit areas');
    recommendations.push('Avoid traveling alone at night');
  }

  if (context.weather === 'bad') {
    recommendations.push('Monitor weather conditions closely');
    recommendations.push('Seek shelter if necessary');
  }

  if (recommendations.length === 0) {
    recommendations.push('Continue following safety guidelines');
    recommendations.push('Keep location tracking enabled');
  }

  return recommendations;
};

// Alert Utilities
export const getAlertPriority = (severity: string, type: number) => {
  if (severity === 'critical' || type === 1) return 1; // Highest priority
  if (severity === 'high') return 2;
  if (severity === 'medium') return 3;
  return 4; // Lowest priority
};

export const getAlertColor = (severity: string) => {
  switch (severity) {
    case 'critical': return COLORS.critical;
    case 'high': return COLORS.danger;
    case 'medium': return COLORS.warning;
    case 'low': return COLORS.info;
    default: return COLORS.secondary;
  }
};

// Storage Utilities
export const storeData = async (key: string, value: any) => {
  try {
    // For React Native, use AsyncStorage
    // For web, use localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(value));
    } else {
      // React Native AsyncStorage would be imported here
      console.log('Storing data:', key, value);
    }
  } catch (error) {
    console.error('Error storing data:', error);
  }
};

export const getData = async (key: string) => {
  try {
    if (typeof window !== 'undefined') {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } else {
      // React Native AsyncStorage would be used here
      console.log('Getting data for key:', key);
      return null;
    }
  } catch (error) {
    console.error('Error getting data:', error);
    return null;
  }
};

// Network Utilities
export const isOnline = () => {
  if (typeof navigator !== 'undefined') {
    return navigator.onLine;
  }
  return true; // Assume online for mobile
};

export const handleNetworkError = (error: any) => {
  if (!isOnline()) {
    return 'No internet connection. Please check your network.';
  }
  
  if (error.message?.includes('timeout')) {
    return 'Request timeout. Please try again.';
  }
  
  if (error.status >= 500) {
    return 'Server error. Please try again later.';
  }
  
  if (error.status === 404) {
    return 'Resource not found.';
  }
  
  if (error.status === 401) {
    return 'Authentication required. Please log in.';
  }
  
  return 'An unexpected error occurred. Please try again.';
};

// Animation Utilities
export const springConfig = {
  damping: 15,
  stiffness: 150,
  mass: 1,
};

export const timingConfig = {
  duration: 300,
  useNativeDriver: true,
};

// Style Utilities
export const createShadow = (elevation: number) => ({
  elevation,
  shadowColor: '#000000',
  shadowOffset: {
    width: 0,
    height: elevation / 2,
  },
  shadowOpacity: 0.1,
  shadowRadius: elevation,
});

export const getSpacing = (size: keyof typeof SPACING) => SPACING[size];

// Emergency Utilities
export const generateEmergencyCode = () => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

export const formatEmergencyMessage = (
  touristName: string,
  location: { latitude: number; longitude: number },
  emergencyCode: string
) => {
  return `🚨 EMERGENCY ALERT 🚨
Tourist: ${touristName}
Emergency Code: ${emergencyCode}
Location: ${formatCoordinates(location.latitude, location.longitude)}
Time: ${formatDateTime(new Date())}
Please respond immediately.`;
};

// Development Utilities
export const isDevelopment = () => {
  return __DEV__ || process.env.NODE_ENV === 'development';
};

export const debugLog = (message: string, data?: any) => {
  if (isDevelopment()) {
    console.log(`[DEBUG] ${message}`, data);
  }
};