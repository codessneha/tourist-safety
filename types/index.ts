// Type definitions for the Tourist Safety System

export interface Tourist {
  id: string;
  blockchain_address?: string;
  blockchain_hash?: string;
  nft_token_id?: number;
  phone: string;
  name: string;
  nationality: string;
  passport_number?: string;
  aadhaar_last_4?: string;
  email?: string;
  profile_photo_ipfs?: string;
  entry_point?: string;
  entry_date?: string;
  planned_exit_date?: string;
  visit_purpose?: string;
  planned_destinations?: any;
  emergency_contact_1?: EmergencyContact;
  emergency_contact_2?: EmergencyContact;
  medical_conditions?: string;
  blood_group?: string;
  safety_score: number;
  risk_category: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'inactive' | 'emergency' | 'missing';
  last_check_in?: string;
  created_at: string;
  updated_at: string;
}

export interface EmergencyContact {
  name: string;
  phone: string;
  relation: string;
}

export interface LocationLog {
  id: number;
  tourist_id: string;
  latitude: number;
  longitude: number;
  altitude?: number;
  accuracy?: number;
  speed?: number;
  battery_level?: number;
  network_type?: string;
  timestamp: string;
}

export interface Geofence {
  id: number;
  name: string;
  description?: string;
  type: 'danger' | 'restricted' | 'safe' | 'tourist_zone' | 'emergency' | 'weather' | 'wildlife';
  geometry: any; // GeoJSON
  center_lat?: number;
  center_lng?: number;
  risk_level: 1 | 2 | 3 | 4 | 5;
  severity: 'low' | 'medium' | 'high' | 'critical';
  entry_alert_message?: string;
  exit_alert_message?: string;
  entry_action?: string;
  active_hours?: any;
  seasonal_active: boolean;
  active_months?: number[];
  created_by?: string;
  weather_dependent: boolean;
  requires_permit: boolean;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Alert {
  id: number;
  user_id: string;
  type: 'panic' | 'geofence' | 'hazard' | 'anomaly' | 'medical' | 'missing';
  category?: 'emergency' | 'warning' | 'info' | 'system';
  geofence_id?: number;
  latitude?: number;
  longitude?: number;
  location_description?: string;
  what3words?: string;
  title: string;
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  priority: 1 | 2 | 3 | 4 | 5;
  status: 'active' | 'acknowledged' | 'responding' | 'resolved';
  assigned_to?: string;
  response_time_minutes?: number;
  resolution_notes?: string;
  automated: boolean;
  source?: string;
  created_at: string;
  acknowledged_at?: string;
  resolved_at?: string;
}

export interface BlockchainTransaction {
  id: number;
  tourist_id?: string;
  transaction_hash: string;
  block_number?: number;
  network: string;
  transaction_type?: string;
  contract_address?: string;
  gas_used?: number;
  gas_price_gwei?: number;
  metadata_ipfs?: string;
  on_chain_data?: any;
  status: 'pending' | 'confirmed' | 'failed';
  confirmation_blocks: number;
  created_at: string;
  confirmed_at?: string;
}

export interface RegistrationFormData {
  fullName: string;
  email: string;
  phone: string;
  passportNumber: string;
  aadharNumber: string;
  password: string;
  confirmPassword: string;
}

export interface LocationData {
  latitude: number;
  longitude: number;
  altitude?: number;
  accuracy?: number;
  speed?: number;
  battery_level?: number;
  network_type?: string;
}

export interface SafetyScore {
  score: number;
  category: 'excellent' | 'good' | 'fair' | 'poor' | 'critical';
  factors: {
    location: number;
    weather: number;
    time: number;
    group_size: number;
    route_deviation: number;
    connectivity: number;
  };
}

// API Response types
export interface ApiResponse<T> {
  data?: T;
  error?: {
    message: string;
    details?: any;
  };
  success: boolean;
}

// Supabase Auth types
export interface AuthUser {
  id: string;
  email?: string;
  user_metadata?: {
    full_name?: string;
    phone?: string;
    passport_number?: string;
  };
}