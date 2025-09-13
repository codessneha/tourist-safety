import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '@/utils/constants';

// Create a custom fetch function to handle network requests
const customFetch: typeof fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  try {
    // Convert URL object to string if needed
    const url = input instanceof URL ? input.toString() : 
               input instanceof Request ? input.url : 
               input;
                
    const response = await fetch(url, {
      ...init,
      headers: {
        ...init?.headers,
        'Content-Type': 'application/json',
      },
    });
    return response;
  } catch (error) {
    console.error('Fetch error:', error);
    throw error;
  }
};

// Initialize Supabase client with custom configuration
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
  global: {
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
    },
    fetch: customFetch,
  },
});

export class SupabaseService {
  // Authentication
  static async signUp(email: string, password: string, userData: any) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: userData
        }
      });
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Sign up error:', error);
      throw error;
    }
  }

  static async signIn(email: string, password: string) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    }
  }

  static async logout() {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  }

  // Tourist Profile Management
  static async createTouristProfile(profileData: any) {
    try {
      const { data, error } = await supabase
        .from('tourists')
        .insert([profileData])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Create profile error:', error);
      throw error;
    }
  }

  static async getTouristProfile(touristId?: string) {
    try {
      // Mock data for now - replace with actual Supabase query
      return {
        id: 'TID2024001',
        name: 'Tourist User',
        nationality: 'Indian',
        phone: '+91 98765 43210',
        email: 'tourist@example.com',
        entry_date: '2024-01-15',
        planned_exit_date: '2024-01-25',
        visit_purpose: 'Tourism',
        safety_score: 75,
        status: 'active',
        blockchain_hash: '0x1a2b3c4d5e6f7890abcdef1234567890abcdef12',
        profile_photo_url: null
      };
    } catch (error) {
      console.error('Get profile error:', error);
      throw error;
    }
  }

  static async updateTouristProfile(touristId: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('tourists')
        .update(updates)
        .eq('id', touristId)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  }

  // Location Tracking
  static async updateLocation(locationData: any) {
    try {
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('location_logs')
        .insert([{
          tourist_id: user.id,
          ...locationData,
          timestamp: new Date().toISOString()
        }]);
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Update location error:', error);
      throw error;
    }
  }

  static async getLocationHistory(touristId: string, hours = 24) {
    try {
      const { data, error } = await supabase
        .from('location_logs')
        .select('*')
        .eq('tourist_id', touristId)
        .gte('timestamp', new Date(Date.now() - hours * 60 * 60 * 1000).toISOString())
        .order('timestamp', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Get location history error:', error);
      throw error;
    }
  }

  // Safety Analysis
  static async calculateSafetyScore(location: any) {
    try {
      // Mock implementation - replace with actual calculation
      const baseScore = 70;
      let score = baseScore;

      // Add location-based adjustments
      if (location.latitude && location.longitude) {
        // Check geofences
        const geofences = await this.getNearbyGeofences(location);
        const highRiskZones = geofences.filter(g => g.risk_level >= 4);
        
        if (highRiskZones.length > 0) {
          score -= 20;
        }
      }

      // Add time-based adjustments
      const hour = new Date().getHours();
      if (hour >= 22 || hour <= 6) {
        score -= 10; // Night time risk
      }

      // Weather considerations (mock)
      score += Math.random() * 20 - 10;

      return Math.max(0, Math.min(100, Math.round(score)));
    } catch (error) {
      console.error('Calculate safety score error:', error);
      return 50; // Default fallback score
    }
  }

  static async getSafetyAnalysis() {
    try {
      // Mock data - replace with actual analysis
      return {
        score: 75,
        currentZone: 'Guwahati Safe Zone',
        risksNearby: [
          {
            title: 'Flash Flood Risk',
            description: 'Heavy rainfall expected in the area',
            distance: 2.5,
            severity: 'medium'
          }
        ],
        recommendations: [
          'Stay in well-lit areas after dark',
          'Keep emergency contacts updated',
          'Monitor weather conditions',
          'Travel in groups when possible'
        ]
      };
    } catch (error) {
      console.error('Get safety analysis error:', error);
      throw error;
    }
  }

  // Geofencing
  static async getNearbyGeofences(location: any) {
    try {
      // Mock geofences - replace with actual query
      return [
        {
          id: 1,
          name: 'Kaziranga Wildlife Zone',
          type: 'wildlife',
          risk_level: 3,
          distance: 5.2
        },
        {
          id: 2,
          name: 'Flash Flood Risk Area',
          type: 'weather',
          risk_level: 4,
          distance: 2.1
        }
      ];
    } catch (error) {
      console.error('Get nearby geofences error:', error);
      return [];
    }
  }

  // Alerts Management
  static async createAlert(alertData: any) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('alerts')
        .insert([{
          tourist_id: user.id,
          ...alertData,
          created_at: new Date().toISOString()
        }])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Create alert error:', error);
      throw error;
    }
  }

  static async createEmergencyAlert(emergencyData: any) {
    try {
      const alertData = {
        alert_type: 1, // Panic button
        severity: 'critical',
        title: 'EMERGENCY ALERT',
        message: 'Tourist has triggered emergency alert and needs immediate assistance',
        latitude: emergencyData.location?.latitude,
        longitude: emergencyData.location?.longitude,
        location_accuracy: emergencyData.location?.accuracy,
        automated: false
      };

      const alert = await this.createAlert(alertData);
      
      // Trigger emergency notifications
      await this.sendEmergencyNotifications(alert);
      
      return alert;
    } catch (error) {
      console.error('Create emergency alert error:', error);
      throw error;
    }
  }

  static async getAlerts(filterType = 'all') {
    try {
      // Mock alerts data - replace with actual query
      const allAlerts = [
        {
          id: 1,
          type: 'geofence',
          title: 'Entered Wildlife Zone',
          message: 'You have entered Kaziranga Wildlife area. Please maintain safe distance from animals.',
          severity: 'medium',
          status: 'resolved',
          created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          location: 'Kaziranga National Park',
          response_time_minutes: 15
        },
        {
          id: 2,
          type: 'weather',
          title: 'Weather Alert',
          message: 'Heavy rainfall expected in your area. Seek shelter if necessary.',
          severity: 'high',
          status: 'active',
          created_at: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
          location: 'Guwahati District'
        }
      ];

      switch (filterType) {
        case 'active':
          return allAlerts.filter(a => a.status === 'active');
        case 'resolved':
          return allAlerts.filter(a => a.status === 'resolved');
        default:
          return allAlerts;
      }
    } catch (error) {
      console.error('Get alerts error:', error);
      return [];
    }
  }

  static async getNearbyAlerts() {
    try {
      // Mock nearby alerts - replace with geospatial query
      return [
        {
          id: 1,
          type: 'weather',
          severity: 'high',
          latitude: 26.1445,
          longitude: 91.7362,
          distance: 2.1
        }
      ];
    } catch (error) {
      console.error('Get nearby alerts error:', error);
      return [];
    }
  }

  // Emergency Contacts
  static async getEmergencyContacts() {
    try {
      // Mock contacts - replace with actual query
      return [
        {
          name: 'John Doe',
          phone: '+91 98765 43210',
          relation: 'Brother',
          priority: 1
        },
        {
          name: 'Emergency Services',
          phone: '112',
          relation: 'Emergency',
          priority: 0
        }
      ];
    } catch (error) {
      console.error('Get emergency contacts error:', error);
      return [];
    }
  }

  static async addEmergencyContact(contactData: any) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      // This would typically update the tourists table's emergency_contact fields
      const { data, error } = await supabase
        .from('tourists')
        .update({
          emergency_contact_1: contactData
        })
        .eq('id', user.id);
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Add emergency contact error:', error);
      throw error;
    }
  }

  // Statistics
  static async getVisitStatistics() {
    try {
      // Mock statistics - replace with actual queries
      return {
        days_in_region: 5,
        places_visited: 12,
        safety_incidents: 0,
        alerts_triggered: 2
      };
    } catch (error) {
      console.error('Get visit statistics error:', error);
      return {
        days_in_region: 0,
        places_visited: 0,
        safety_incidents: 0,
        alerts_triggered: 0
      };
    }
  }

  // Notifications
  static async sendEmergencyNotifications(alert: any) {
    try {
      // This would integrate with push notification services
      console.log('Sending emergency notifications for alert:', alert.id);
      
      // Send to emergency services
      // Send to emergency contacts
      // Send to nearby authorities
      
      return true;
    } catch (error) {
      console.error('Send emergency notifications error:', error);
      return false;
    }
  }

  // Tracking Status
  static async updateTrackingStatus(enabled: boolean) {
    try {
      // This would update user preferences or tracking settings
      console.log('Updating tracking status to:', enabled);
      return enabled;
    } catch (error) {
      console.error('Update tracking status error:', error);
      throw error;
    }
  }
}

export { supabase };