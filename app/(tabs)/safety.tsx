import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Alert
} from 'react-native';
import { Shield, MapPin, Clock, Users, TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, Circle as XCircle } from 'lucide-react-native';
import { SupabaseService } from '@/services/supabase';

export default function SafetyScreen() {
  const [safetyData, setSafetyData] = useState({
    score: 75,
    currentZone: 'Safe Zone',
    risksNearby: [],
    recommendations: [],
    geofences: []
  });
  
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [activeTracking, setActiveTracking] = useState(true);

  useEffect(() => {
    loadSafetyData();
    loadEmergencyContacts();
  }, []);

  const loadSafetyData = async () => {
    try {
      const data = await SupabaseService.getSafetyAnalysis();
      setSafetyData(data);
    } catch (error) {
      console.error('Failed to load safety data:', error);
    }
  };

  const loadEmergencyContacts = async () => {
    try {
      const contacts = await SupabaseService.getEmergencyContacts();
      setEmergencyContacts(contacts);
    } catch (error) {
      console.error('Failed to load emergency contacts:', error);
    }
  };

  const toggleTracking = async () => {
    try {
      const newStatus = !activeTracking;
      await SupabaseService.updateTrackingStatus(newStatus);
      setActiveTracking(newStatus);
    } catch (error) {
      console.error('Failed to toggle tracking:', error);
      Alert.alert('Error', 'Failed to update tracking status');
    }
  };

  const getSafetyColor = (score) => {
    if (score >= 80) return '#059669';
    if (score >= 60) return '#D97706';
    return '#DC2626';
  };

  const getSafetyLevel = (score) => {
    if (score >= 80) return 'High';
    if (score >= 60) return 'Medium';
    return 'Low';
  };

  const RiskItem = ({ risk }) => (
    <View style={styles.riskItem}>
      <AlertTriangle size={16} color="#DC2626" />
      <View style={styles.riskContent}>
        <Text style={styles.riskTitle}>{risk.title}</Text>
        <Text style={styles.riskDescription}>{risk.description}</Text>
        <Text style={styles.riskDistance}>
          {risk.distance}km away • {risk.severity} risk
        </Text>
      </View>
    </View>
  );

  const RecommendationItem = ({ recommendation }) => (
    <View style={styles.recommendationItem}>
      <CheckCircle size={16} color="#059669" />
      <Text style={styles.recommendationText}>{recommendation}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Safety Dashboard</Text>
        <Text style={styles.headerSubtitle}>Real-time safety monitoring</Text>
      </View>

      {/* Safety Score Card */}
      <View style={styles.scoreCard}>
        <View style={styles.scoreHeader}>
          <Shield size={24} color={getSafetyColor(safetyData.score)} />
          <Text style={styles.scoreTitle}>Safety Score</Text>
        </View>
        
        <View style={styles.scoreDisplay}>
          <Text style={[styles.scoreNumber, { color: getSafetyColor(safetyData.score) }]}>
            {safetyData.score}
          </Text>
          <Text style={styles.scoreLevel}>
            {getSafetyLevel(safetyData.score)} Safety
          </Text>
        </View>

        <View style={styles.scoreBar}>
          <View 
            style={[
              styles.scoreProgress, 
              { 
                width: `${safetyData.score}%`,
                backgroundColor: getSafetyColor(safetyData.score)
              }
            ]} 
          />
        </View>
      </View>

      {/* Current Location Status */}
      <View style={styles.statusCard}>
        <View style={styles.statusHeader}>
          <MapPin size={20} color="#2563EB" />
          <Text style={styles.statusTitle}>Current Zone</Text>
        </View>
        <Text style={styles.statusValue}>{safetyData.currentZone}</Text>
        
        <View style={styles.trackingToggle}>
          <Text style={styles.trackingText}>Location Tracking</Text>
          <TouchableOpacity 
            style={[styles.toggle, activeTracking && styles.toggleActive]}
            onPress={toggleTracking}
          >
            <View style={[styles.toggleThumb, activeTracking && styles.thumbActive]} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Nearby Risks */}
      {safetyData.risksNearby.length > 0 && (
        <View style={styles.risksCard}>
          <Text style={styles.cardTitle}>Nearby Risks</Text>
          {safetyData.risksNearby.map((risk, index) => (
            <RiskItem key={index} risk={risk} />
          ))}
        </View>
      )}

      {/* Safety Recommendations */}
      <View style={styles.recommendationsCard}>
        <Text style={styles.cardTitle}>Safety Recommendations</Text>
        {safetyData.recommendations.map((recommendation, index) => (
          <RecommendationItem key={index} recommendation={recommendation} />
        ))}
      </View>

      {/* Emergency Contacts */}
      <View style={styles.contactsCard}>
        <Text style={styles.cardTitle}>Emergency Contacts</Text>
        {emergencyContacts.map((contact, index) => (
          <View key={index} style={styles.contactItem}>
            <Users size={16} color="#64748B" />
            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>{contact.name}</Text>
              <Text style={styles.contactPhone}>{contact.phone}</Text>
            </View>
          </View>
        ))}
        
        <TouchableOpacity style={styles.addContactButton}>
          <Text style={styles.addContactText}>+ Add Emergency Contact</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#64748B',
  },
  scoreCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    marginTop: 10,
    padding: 24,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  scoreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  scoreTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginLeft: 8,
  },
  scoreDisplay: {
    alignItems: 'center',
    marginBottom: 16,
  },
  scoreNumber: {
    fontSize: 48,
    fontWeight: '800',
  },
  scoreLevel: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 4,
  },
  scoreBar: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  scoreProgress: {
    height: '100%',
    borderRadius: 4,
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    marginTop: 10,
    padding: 20,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginLeft: 8,
  },
  statusValue: {
    fontSize: 18,
    fontWeight: '500',
    color: '#059669',
    marginBottom: 16,
  },
  trackingToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  trackingText: {
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '500',
  },
  toggle: {
    width: 50,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    padding: 2,
  },
  toggleActive: {
    backgroundColor: '#2563EB',
  },
  toggleThumb: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
    elevation: 2,
  },
  thumbActive: {
    transform: [{ translateX: 20 }],
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 16,
  },
  risksCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    marginTop: 10,
    padding: 20,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  riskItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  riskContent: {
    flex: 1,
    marginLeft: 12,
  },
  riskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
  },
  riskDescription: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 4,
  },
  riskDistance: {
    fontSize: 12,
    color: '#DC2626',
    fontWeight: '500',
  },
  recommendationsCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    marginTop: 10,
    padding: 20,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  recommendationText: {
    flex: 1,
    fontSize: 14,
    color: '#1E293B',
    marginLeft: 12,
    lineHeight: 20,
  },
  contactsCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    marginTop: 10,
    padding: 20,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  contactInfo: {
    marginLeft: 12,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E293B',
  },
  contactPhone: {
    fontSize: 14,
    color: '#64748B',
  },
  addContactButton: {
    marginTop: 8,
    paddingVertical: 8,
  },
  addContactText: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: '500',
  },
  bottomPadding: {
    height: 20,
  },
});