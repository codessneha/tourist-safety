import * as Location from 'expo-location';
import { Platform } from 'react-native';

export interface LocationData {
  latitude: number;
  longitude: number;
  altitude?: number;
  accuracy?: number;
  speed?: number;
  timestamp: string;
}

export class LocationService {
  private static watchId: Location.LocationSubscription | null = null;
  private static isTracking = false;

  // Request location permissions
  static async requestPermissions() {
    try {
      if (Platform.OS === 'web') {
        // Web platform - use browser geolocation API
        return new Promise((resolve) => {
          if (!navigator.geolocation) {
            resolve({ granted: false, canAskAgain: false });
            return;
          }

          navigator.geolocation.getCurrentPosition(
            () => resolve({ granted: true, canAskAgain: true }),
            () => resolve({ granted: false, canAskAgain: true })
          );
        });
      }

      // Mobile platforms
      let { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        return { granted: false, canAskAgain: true };
      }

      // Also request background permissions for continuous tracking
      const backgroundStatus = await Location.requestBackgroundPermissionsAsync();
      
      return { 
        granted: true, 
        canAskAgain: true,
        backgroundGranted: backgroundStatus.status === 'granted'
      };
    } catch (error) {
      console.error('Error requesting location permissions:', error);
      return { granted: false, canAskAgain: false };
    }
  }

  // Get current location
  static async getCurrentLocation(): Promise<LocationData | null> {
    try {
      if (Platform.OS === 'web') {
        // Web platform implementation
        return new Promise((resolve, reject) => {
          if (!navigator.geolocation) {
            reject(new Error('Geolocation not supported'));
            return;
          }

          navigator.geolocation.getCurrentPosition(
            (position) => {
              resolve({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                altitude: position.coords.altitude || undefined,
                accuracy: position.coords.accuracy || undefined,
                speed: position.coords.speed || undefined,
                timestamp: new Date().toISOString(),
              });
            },
            (error) => reject(error),
            {
              enableHighAccuracy: true,
              timeout: 15000,
              maximumAge: 10000,
            }
          );
        });
      }

      // Mobile platforms
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
        maximumAge: 10000,
      });

      return {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        altitude: location.coords.altitude || undefined,
        accuracy: location.coords.accuracy || undefined,
        speed: location.coords.speed || undefined,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error getting current location:', error);
      return null;
    }
  }

  // Start continuous location tracking
  static async startTracking(onLocationUpdate: (location: LocationData) => void) {
    try {
      if (this.isTracking) {
        console.log('Location tracking already started');
        return;
      }

      if (Platform.OS === 'web') {
        // Web platform implementation
        if (!navigator.geolocation) {
          throw new Error('Geolocation not supported');
        }

        const watchId = navigator.geolocation.watchPosition(
          (position) => {
            const locationData: LocationData = {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              altitude: position.coords.altitude || undefined,
              accuracy: position.coords.accuracy || undefined,
              speed: position.coords.speed || undefined,
              timestamp: new Date().toISOString(),
            };
            onLocationUpdate(locationData);
          },
          (error) => {
            console.error('Web geolocation error:', error);
          },
          {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 30000,
          }
        );

        // Store watchId for cleanup
        (this as any).webWatchId = watchId;
        this.isTracking = true;
        return;
      }

      // Mobile platforms
      this.watchId = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 30000, // Update every 30 seconds
          distanceInterval: 50, // Update every 50 meters
        },
        (location) => {
          const locationData: LocationData = {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            altitude: location.coords.altitude || undefined,
            accuracy: location.coords.accuracy || undefined,
            speed: location.coords.speed || undefined,
            timestamp: new Date().toISOString(),
          };
          onLocationUpdate(locationData);
        }
      );

      this.isTracking = true;
      console.log('Location tracking started');
    } catch (error) {
      console.error('Error starting location tracking:', error);
      throw error;
    }
  }

  // Stop location tracking
  static async stopTracking() {
    try {
      if (Platform.OS === 'web') {
        if ((this as any).webWatchId) {
          navigator.geolocation.clearWatch((this as any).webWatchId);
          (this as any).webWatchId = null;
        }
      } else {
        if (this.watchId) {
          this.watchId.remove();
          this.watchId = null;
        }
      }

      this.isTracking = false;
      console.log('Location tracking stopped');
    } catch (error) {
      console.error('Error stopping location tracking:', error);
    }
  }

  // Check if currently tracking
  static isCurrentlyTracking(): boolean {
    return this.isTracking;
  }

  // Calculate distance between two points (Haversine formula)
  static calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = this.toRadians(lat2 - lat1);
    const dLon = this.toRadians(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(lat1)) * Math.cos(this.toRadians(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in kilometers
  }

  private static toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  // Check if location is within geofence
  static isWithinGeofence(
    currentLat: number,
    currentLon: number,
    geofenceLat: number,
    geofenceLon: number,
    radiusKm: number
  ): boolean {
    const distance = this.calculateDistance(
      currentLat,
      currentLon,
      geofenceLat,
      geofenceLon
    );
    return distance <= radiusKm;
  }

  // Get location-based recommendations
  static async getLocationRecommendations(location: LocationData) {
    try {
      // Mock implementation - would integrate with weather API, local databases, etc.
      const recommendations = [];
      
      // Time-based recommendations
      const hour = new Date().getHours();
      if (hour >= 20 || hour <= 6) {
        recommendations.push('It\'s late/early - stay in well-lit areas');
      }

      // Weather-based recommendations (would integrate with weather API)
      recommendations.push('Weather conditions are favorable for outdoor activities');

      // Location-based recommendations (would check against geofences)
      if (location.latitude > 26.0 && location.latitude < 28.0) {
        recommendations.push('You\'re in Northeast India - follow local guidelines');
      }

      return recommendations;
    } catch (error) {
      console.error('Error getting location recommendations:', error);
      return [];
    }
  }

  // Emergency location sharing
  static async shareEmergencyLocation(location: LocationData) {
    try {
      // This would integrate with emergency services and contacts
      console.log('Sharing emergency location:', location);
      
      // Generate emergency location data
      const emergencyData = {
        ...location,
        what3words: await this.getWhat3WordsAddress(location),
        nearestLandmarks: await this.getNearestLandmarks(location),
        emergencyContacts: [], // Would fetch from user profile
      };

      return emergencyData;
    } catch (error) {
      console.error('Error sharing emergency location:', error);
      throw error;
    }
  }

  // Get What3Words address (mock implementation)
  private static async getWhat3WordsAddress(location: LocationData) {
    try {
      // Mock What3Words address - integrate with actual API
      const words = ['secure', 'tourist', 'location'];
      return words.join('.');
    } catch (error) {
      console.error('Error getting What3Words address:', error);
      return null;
    }
  }

  // Get nearest landmarks (mock implementation)
  private static async getNearestLandmarks(location: LocationData) {
    try {
      // Mock landmarks - would integrate with maps API
      return [
        { name: 'Guwahati Railway Station', distance: 2.1 },
        { name: 'Kamakhya Temple', distance: 5.3 },
      ];
    } catch (error) {
      console.error('Error getting nearest landmarks:', error);
      return [];
    }
  }
}