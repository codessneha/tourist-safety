import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity,
  Dimensions 
} from 'react-native';
import MapView, { Circle, Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { MapPin, TriangleAlert as AlertTriangle, Shield, Navigation, Layers } from 'lucide-react-native';

interface Location {
  latitude: number;
  longitude: number;
  accuracy?: number;
  altitude?: number;
  speed?: number;
  timestamp?: string;
}

interface Alert {
  id: string | number;
  latitude: number;
  longitude: number;
  title?: string;
  description?: string;
}

interface SafetyMapProps {
  currentLocation: Location | null;
  nearbyAlerts: Alert[];
  style?: object;
}

export function SafetyMap({ currentLocation, nearbyAlerts, style = {} }: SafetyMapProps) {
  const [mapType, setMapType] = useState('standard');
  const [showSafetyLayer, setShowSafetyLayer] = useState(true);

  // Mock geofence data - replace with actual data from Supabase
  const mockGeofences = [
    {
      id: 1,
      name: 'Kaziranga Wildlife Zone',
      type: 'wildlife',
      risk_level: 3,
      center_lat: 26.5775,
      center_lng: 93.1717,
      radius: 5000,
    },
    {
      id: 2,
      name: 'Flash Flood Risk Area',
      type: 'weather',
      risk_level: 4,
      center_lat: 26.1445,
      center_lng: 91.7362,
      radius: 3000,
    }
  ];

  const getRiskColor = (riskLevel: number): string => {
    switch (riskLevel) {
      case 1: return '#059669'; // Safe - Green
      case 2: return '#22C55E'; // Low risk - Light green
      case 3: return '#D97706'; // Medium risk - Orange
      case 4: return '#EA580C'; // High risk - Dark orange
      case 5: return '#DC2626'; // Very high risk - Red
      default: return '#64748B';
    }
  };

  const CurrentLocationMarker = () => (
    <View style={styles.currentLocationMarker}>
      <View style={styles.locationPulse} />
      <View style={styles.locationDot} />
    </View>
  );

  return (
    <View style={[styles.container, style]}>
      <MapView
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: currentLocation?.latitude || 28.6139, // Default to New Delhi
          longitude: currentLocation?.longitude || 77.2090,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        showsUserLocation={true}
        showsMyLocationButton={true}
        followsUserLocation={true}
      >
        {/* Geofence circles */}
        {showSafetyLayer && mockGeofences.map(geofence => (
          <Circle
            key={geofence.id}
            center={{
              latitude: geofence.center_lat,
              longitude: geofence.center_lng
            }}
            radius={geofence.radius}
            fillColor={`${getRiskColor(geofence.risk_level)}40`}
            strokeColor={getRiskColor(geofence.risk_level)}
            strokeWidth={2}
          />
        ))}
        
        {/* Alert markers */}
        {nearbyAlerts.map((alert: Alert) => (
          <Marker
            key={alert.id}
            coordinate={{
              latitude: alert.latitude,
              longitude: alert.longitude
            }}
            title={alert.title}
            description={alert.description}
          >
            <View style={styles.alertMarker}>
              <AlertTriangle size={20} color="#FFFFFF" />
            </View>
          </Marker>
        ))}
      </MapView>

      {/* Map Controls */}
      <View style={styles.controls}>
        <TouchableOpacity 
          style={styles.controlButton}
          onPress={() => setShowSafetyLayer(!showSafetyLayer)}
        >
          <Layers size={16} color={showSafetyLayer ? '#2563EB' : '#64748B'} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.controlButton}>
          <Navigation size={16} color="#64748B" />
        </TouchableOpacity>
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        <Text style={styles.legendTitle}>Safety Zones</Text>
        
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#059669' }]} />
          <Text style={styles.legendText}>Safe Zone</Text>
        </View>
        
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#D97706' }]} />
          <Text style={styles.legendText}>Caution Zone</Text>
        </View>
        
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#DC2626' }]} />
          <Text style={styles.legendText}>High Risk Zone</Text>
        </View>
      </View>

      {/* Location Info */}
      {currentLocation && (
        <View style={styles.locationInfo}>
          <View style={styles.locationHeader}>
            <MapPin size={16} color="#2563EB" />
            <Text style={styles.locationTitle}>Current Location</Text>
          </View>
          <Text style={styles.locationCoords}>
            {currentLocation.latitude?.toFixed(6)}, {currentLocation.longitude?.toFixed(6)}
          </Text>
          <Text style={styles.locationAccuracy}>
            Accuracy: ±{currentLocation.accuracy || 10}m
          </Text>
        </View>
      )}
    </View>
  );
}

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  mapContainer: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  mapPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  mapPlaceholderText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#64748B',
    marginTop: 12,
  },
  mapSubtext: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 4,
    maxWidth: 200,
  },
  geofenceOverlay: {
    position: 'absolute',
    top: 100,
    left: 50,
    right: 50,
    padding: 12,
    borderRadius: 8,
    borderWidth: 2,
    backgroundColor: 'rgba(217, 119, 6, 0.1)',
  },
  geofenceName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
  },
  geofenceType: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
  },
  alertMarker: {
    position: 'absolute',
    top: 80,
    right: 80,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  currentLocationMarker: {
    position: 'absolute',
    top: 150,
    left: '50%',
    transform: [{ translateX: -15 }],
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationPulse: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(37, 99, 235, 0.3)',
    position: 'absolute',
  },
  locationDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#2563EB',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  controls: {
    position: 'absolute',
    top: 20,
    right: 20,
    gap: 8,
  },
  controlButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  legend: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  legendTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  legendText: {
    fontSize: 10,
    color: '#64748B',
  },
  locationInfo: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    maxWidth: 160,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  locationTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
    marginLeft: 4,
  },
  locationCoords: {
    fontSize: 10,
    color: '#64748B',
    marginBottom: 2,
  },
  locationAccuracy: {
    fontSize: 9,
    color: '#94A3B8',
  },
});