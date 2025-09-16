// App Configuration
export const APP_CONFIG = {
  name: 'Smart Tourist Safety',
  version: '1.0.0',
  description: 'AI-powered tourist safety monitoring for Northeast India',
  region: 'Northeast India',
};

// Supabase Configuration
export const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://your-project.supabase.co';
export const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'your-anon-key';

// Debug logging (remove in production)
console.log('Supabase configured:', {
  url: SUPABASE_URL.includes('supabase.co') ? 'Valid' : 'Invalid',
  keyLength: SUPABASE_ANON_KEY?.length || 0
});
//API Configuration
export const API_ENDPOINTS = {
  weather: 'https://api.openweathermap.org/data/2.5',
  maps: 'https://api.olamaps.io/places/v1',
  what3words: 'https://api.what3words.com/v3',
};

//API Keys (these should be in environment variables)
export const API_KEYS = {
  weather: process.env.EXPO_PUBLIC_WEATHER_API_KEY || 'your-weather-key',
  maps: process.env.EXPO_PUBLIC_MAPS_API_KEY || 'your-maps-key',
  what3words: process.env.EXPO_PUBLIC_WHAT3WORDS_KEY || 'your-what3words-key',
};

// Emergency Contact Numbers
export const EMERGENCY_CONTACTS = {
  police: '100',
  fire: '101',
  ambulance: '102',
  unified: '112',
  disaster: '108',
  women: '1090',
  child: '1098',
  tourist_helpline: '1363',
};

// Location Configuration
export const LOCATION_CONFIG = {
  accuracy: 'high' as const,
  updateInterval: 30000, // 30 seconds
  distanceFilter: 50, // 50 meters
  timeout: 15000, // 15 seconds
  maximumAge: 60000, // 1 minute
};

// Geofence Types
export const GEOFENCE_TYPES = {
  SAFE: 'safe',
  TOURIST_ZONE: 'tourist_zone',
  RESTRICTED: 'restricted',
  DANGER: 'danger',
  WILDLIFE: 'wildlife',
  WEATHER: 'weather',
  EMERGENCY: 'emergency',
} as const;

// Alert Types
export const ALERT_TYPES = {
  PANIC: 1,
  GEOFENCE: 2,
  ANOMALY: 3,
  WEATHER: 4,
  MEDICAL: 5,
  MISSING: 6,
} as const;

// Severity Levels
export const SEVERITY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical',
} as const;

// Safety Score Thresholds
export const SAFETY_THRESHOLDS = {
  EXCELLENT: 85,
  GOOD: 70,
  FAIR: 55,
  POOR: 40,
  CRITICAL: 0,
};

// Color Palette
export const COLORS = {
  // Primary Colors
  primary: '#2563EB',
  secondary: '#64748B',
  accent: '#F97316',

  // Safety Colors
  safe: '#059669',
  warning: '#D97706',
  danger: '#DC2626',
  critical: '#991B1B',

  // Status Colors
  success: '#22C55E',
  error: '#EF4444',
  info: '#3B82F6',

  // Background Colors
  background: '#F8FAFC',
  surface: '#FFFFFF',
  card: '#FFFFFF',

  // Text Colors
  text: {
    primary: '#1E293B',
    secondary: '#64748B',
    muted: '#94A3B8',
    inverse: '#FFFFFF',
  },

  // Border Colors
  border: {
    light: '#F1F5F9',
    default: '#E2E8F0',
    dark: '#CBD5E1',
  },
};

// Typography
export const TYPOGRAPHY = {
  fontSizes: {
    xs: 10,
    sm: 12,
    base: 14,
    lg: 16,
    xl: 18,
    '2xl': 20,
    '3xl': 24,
    '4xl': 28,
    '5xl': 32,
    '6xl': 36,
  },
  fontWeights: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900',
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

// Spacing
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
};

// Animation Duration
export const ANIMATION = {
  fast: 150,
  normal: 300,
  slow: 500,
  verySlow: 1000,
};

// Language Support
export const LANGUAGES = {
  EN: 'en',
  HI: 'hi',
  AS: 'as',
  BN: 'bn',
  NE: 'ne',
} as const;

// Default Language Strings
export const DEFAULT_STRINGS = {
  app_name: 'Smart Tourist Safety',
  emergency: 'Emergency',
  panic_button: 'SOS',
  safety_score: 'Safety Score',
  location_tracking: 'Location Tracking',
  alerts: 'Alerts',
  profile: 'Profile',
};

// Blockchain Configuration
export const BLOCKCHAIN_CONFIG = {
  network: 'polygon-mumbai',
  contractAddress: '0x742d35Cc6635C0532925a3b8D1b2F9E8E58E55B4',
  rpcUrl: 'https://rpc-mumbai.maticvigil.com',
  explorerUrl: 'https://mumbai.polygonscan.com',
};

// Push Notification Configuration
export const NOTIFICATION_CONFIG = {
  channels: {
    emergency: {
      id: 'emergency',
      name: 'Emergency Alerts',
      importance: 'high',
      sound: true,
      vibration: true,
    },
    safety: {
      id: 'safety',
      name: 'Safety Notifications',
      importance: 'normal',
      sound: true,
      vibration: false,
    },
    location: {
      id: 'location',
      name: 'Location Updates',
      importance: 'low',
      sound: false,
      vibration: false,
    },
  },
};

// Feature Flags
export const FEATURE_FLAGS = {
  blockchain: true,
  voiceAlerts: false,
  familyTracking: true,
  weatherIntegration: true,
  offlineMode: false,
  biometricAuth: false,
};

// Regional Configuration for Northeast India
export const REGIONAL_CONFIG = {
  states: [
    'Assam',
    'Arunachal Pradesh',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Tripura',
    'Sikkim',
  ],
  languages: ['English', 'Hindi', 'Assamese', 'Bengali', 'Nepali'],
  timeZone: 'Asia/Kolkata',
  currency: 'INR',
  emergencyServices: {
    police: '100',
    medical: '102',
    fire: '101',
    disaster: '108',
  },
};

// Tourist Attraction Categories
export const ATTRACTION_CATEGORIES = {
  WILDLIFE: 'wildlife',
  CULTURAL: 'cultural',
  ADVENTURE: 'adventure',
  RELIGIOUS: 'religious',
  NATURAL: 'natural',
  HISTORICAL: 'historical',
} as const;

// Risk Assessment Factors
export const RISK_FACTORS = {
  location: 0.3,
  weather: 0.2,
  time: 0.15,
  group_size: 0.15,
  route_deviation: 0.1,
  connectivity: 0.1,
};

// Mock Data for Development
export const MOCK_DATA = {
  geofences: [
    {
      id: 1,
      name: 'Kaziranga Wildlife Zone',
      type: 'wildlife',
      risk_level: 3,
      center_lat: 26.5775,
      center_lng: 93.1717,
    },
    {
      id: 2,
      name: 'Guwahati Safe Zone',
      type: 'safe',
      risk_level: 1,
      center_lat: 26.1445,
      center_lng: 91.7362,
    },
  ],
  tourist: {
    id: 'TID2024001',
    name: 'Tourist User',
    nationality: 'Indian',
    safety_score: 75,
    status: 'active',
  },
};