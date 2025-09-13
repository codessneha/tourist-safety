import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { SafetyMap } from '@/components/SafetyMap';
import { LocationService } from '@/services/location';
import { SupabaseService, supabase } from '@/services/supabase';

interface Location {
  latitude: number;
  longitude: number;
  accuracy?: number;
  altitude?: number;
  speed?: number;
  timestamp?: string;
}

interface AlertData {
  id: number;
  type: string;
  severity: string;
  latitude: number;
  longitude: number;
  distance: number;
}

export default function MapScreen() {
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [nearbyAlerts, setNearbyAlerts] = useState<AlertData[]>([]);
  const [isTracking, setIsTracking] = useState<boolean>(false);

  useEffect(() => {
    initializeLocationTracking();
    fetchNearbyAlerts();
  }, []);

  const initializeLocationTracking = async () => {
    try {
      const permission = await LocationService.requestPermissions() as { granted: boolean };
      if (!permission.granted) {
        Alert.alert(
          'Location Permission Required',
          'This app needs location access to ensure your safety while traveling.',
          [{ text: 'OK' }]
        );
        return;
      }

      setIsTracking(true);
      
      // Start location tracking
      LocationService.startTracking((location) => {
        setCurrentLocation(location);
        updateLocationInDatabase(location);
      });

    } catch (error) {
      console.error('Failed to initialize location tracking:', error);
      Alert.alert('Error', 'Failed to start location tracking');
    }
  };

  const updateLocationInDatabase = async (location: Location) => {
    try {
      // Check if user is authenticated before updating location
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await SupabaseService.updateLocation(location);
      } else {
        console.log('User not authenticated, skipping location update');
      }
    } catch (error) {
      console.error('Failed to update location:', error);
    }
  };


  const fetchNearbyAlerts = async () => {
    try {
      const alerts = await SupabaseService.getNearbyAlerts();
      setNearbyAlerts(alerts);
    } catch (error) {
      console.error('Failed to fetch alerts:', error);
    }
  };


  return (
    <View style={styles.container}>
      <SafetyMap
        currentLocation={currentLocation}
        nearbyAlerts={nearbyAlerts}
        style={styles.map}
      />  
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  map: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 60,
    right: 20,
    alignItems: 'center',
    gap: 20,
  },
  safetyScore: {
    marginBottom: 10,
  },
  panicButton: {
    elevation: 8,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});