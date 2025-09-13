import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Image,
  Alert
} from 'react-native';
import { User, Settings, Shield, Phone, Globe, FileText, LogOut, CreditCard as Edit, QrCode, Smartphone } from 'lucide-react-native';
import { NFTDisplay } from '@/components/NFTDisplay';
import { SupabaseService } from '@/services/supabase';

export default function ProfileScreen() {
  const [profile, setProfile] = useState({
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
    blockchain_hash: '0x1a2b3c4d5e6f...',
    profile_photo_url: null
  });

  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [visitStats, setVisitStats] = useState({
    days_in_region: 5,
    places_visited: 12,
    safety_incidents: 0,
    alerts_triggered: 2
  });

  useEffect(() => {
    loadProfileData();
    loadEmergencyContacts();
    loadVisitStats();
  }, []);

  const loadProfileData = async () => {
    try {
      const data = await SupabaseService.getTouristProfile();
      if (data) setProfile(data);
    } catch (error) {
      console.error('Failed to load profile:', error);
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

  const loadVisitStats = async () => {
    try {
      const stats = await SupabaseService.getVisitStatistics();
      if (stats) setVisitStats(stats);
    } catch (error) {
      console.error('Failed to load visit stats:', error);
    }
  };

  const handleShowQRCode = () => {
    Alert.alert(
      'Tourist ID QR Code',
      'Show this QR code to authorities for instant verification.',
      [{ text: 'OK' }]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout? This will stop location tracking.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: performLogout
        }
      ]
    );
  };

  const performLogout = async () => {
    try {
      await SupabaseService.logout();
      // Navigate to login screen
    } catch (error) {
      console.error('Failed to logout:', error);
      Alert.alert('Error', 'Failed to logout. Please try again.');
    }
  };

  const getSafetyColor = (score) => {
    if (score >= 80) return '#059669';
    if (score >= 60) return '#D97706';
    return '#DC2626';
  };

  const ProfileSection = ({ title, children }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );

  const InfoRow = ({ icon, label, value }) => (
    <View style={styles.infoRow}>
      {icon}
      <View style={styles.infoContent}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );

  const StatCard = ({ title, value, subtitle }) => (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
      {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.editButton}>
          <Edit size={20} color="#2563EB" />
        </TouchableOpacity>
      </View>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            {profile.profile_photo_url ? (
              <Image source={{ uri: profile.profile_photo_url }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <User size={32} color="#64748B" />
              </View>
            )}
          </View>
          
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{profile.name}</Text>
            <Text style={styles.profileId}>ID: {profile.id}</Text>
            <View style={styles.statusContainer}>
              <View style={[styles.statusDot, { backgroundColor: getSafetyColor(profile.safety_score) }]} />
              <Text style={styles.statusText}>
                Safety Score: {profile.safety_score}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.qrButton} onPress={handleShowQRCode}>
            <QrCode size={16} color="#2563EB" />
            <Text style={styles.qrButtonText}>Show QR</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.shareButton}>
            <Smartphone size={16} color="#059669" />
            <Text style={styles.shareButtonText}>Share Location</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Visit Statistics */}
      <ProfileSection title="Visit Statistics">
        <View style={styles.statsGrid}>
          <StatCard
            title="Days in Region"
            value={visitStats.days_in_region}
            subtitle="Current visit"
          />
          <StatCard
            title="Places Visited"
            value={visitStats.places_visited}
            subtitle="This trip"
          />
          <StatCard
            title="Safety Incidents"
            value={visitStats.safety_incidents}
            subtitle="All time"
          />
          <StatCard
            title="Alerts"
            value={visitStats.alerts_triggered}
            subtitle="This month"
          />
        </View>
      </ProfileSection>

      {/* Personal Information */}
      <ProfileSection title="Personal Information">
        <InfoRow
          icon={<User size={16} color="#64748B" />}
          label="Nationality"
          value={profile.nationality}
        />
        <InfoRow
          icon={<Phone size={16} color="#64748B" />}
          label="Phone"
          value={profile.phone}
        />
        <InfoRow
          icon={<Globe size={16} color="#64748B" />}
          label="Email"
          value={profile.email}
        />
        <InfoRow
          icon={<FileText size={16} color="#64748B" />}
          label="Visit Purpose"
          value={profile.visit_purpose}
        />
      </ProfileSection>

      {/* Emergency Contacts */}
      <ProfileSection title="Emergency Contacts">
        {emergencyContacts.map((contact, index) => (
          <View key={index} style={styles.contactCard}>
            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>{contact.name}</Text>
              <Text style={styles.contactPhone}>{contact.phone}</Text>
              <Text style={styles.contactRelation}>{contact.relation}</Text>
            </View>
          </View>
        ))}
        
        <TouchableOpacity style={styles.addContactButton}>
          <Text style={styles.addContactText}>+ Add Emergency Contact</Text>
        </TouchableOpacity>
      </ProfileSection>

      {/* Blockchain ID */}
      <ProfileSection title="Digital Identity">
        <NFTDisplay 
          touristId={profile.id}
          blockchainHash={profile.blockchain_hash}
        />
      </ProfileSection>

      {/* Settings Options */}
      <ProfileSection title="Settings">
        <TouchableOpacity style={styles.settingItem}>
          <Settings size={20} color="#64748B" />
          <Text style={styles.settingText}>App Settings</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.settingItem}>
          <Shield size={20} color="#64748B" />
          <Text style={styles.settingText}>Privacy Settings</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.settingItem} onPress={handleLogout}>
          <LogOut size={20} color="#DC2626" />
          <Text style={[styles.settingText, { color: '#DC2626' }]}>Logout</Text>
        </TouchableOpacity>
      </ProfileSection>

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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E293B',
  },
  editButton: {
    padding: 8,
  },
  profileCard: {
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
  profileHeader: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  avatarContainer: {
    marginRight: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  avatarPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  profileId: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1E293B',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  qrButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
  },
  qrButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563EB',
    marginLeft: 6,
  },
  shareButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    backgroundColor: '#ECFDF5',
    borderRadius: 12,
  },
  shareButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#059669',
    marginLeft: 6,
  },
  section: {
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1E293B',
  },
  statTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    marginTop: 4,
    textAlign: 'center',
  },
  statSubtitle: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  infoContent: {
    flex: 1,
    marginLeft: 12,
  },
  infoLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '500',
  },
  contactCard: {
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
  },
  contactPhone: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 2,
  },
  contactRelation: {
    fontSize: 12,
    color: '#94A3B8',
  },
  addContactButton: {
    padding: 12,
    alignItems: 'center',
  },
  addContactText: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: '500',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  settingText: {
    fontSize: 16,
    color: '#1E293B',
    marginLeft: 12,
    fontWeight: '500',
  },
  bottomPadding: {
    height: 20,
  },
});