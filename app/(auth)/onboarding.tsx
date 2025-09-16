import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet 
} from 'react-native';
import { useState, useEffect } from 'react';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../../services/supabase';
import * as Location from 'expo-location';
import type { User } from '@supabase/supabase-js';

interface OnboardingData {
  age: string;
  gender: string;
  nationality: string;
  entryDate: string;
  plannedExitDate: string;
  visaType: string;
  purposeOfVisit: string;
  accommodationAddress: string;
  localContactName: string;
  localContactPhone: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelation: string;
  medicalConditions: string;
  medications: string;
  allergies: string;
  dietaryRestrictions: string;
  travelInsurance: string;
  insuranceProvider: string;
  policyNumber: string;
}

export default function OnboardingScreen() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState<OnboardingData>({
    age: '',
    gender: '',
    nationality: '',
    entryDate: '',
    plannedExitDate: '',
    visaType: '',
    purposeOfVisit: '',
    accommodationAddress: '',
    localContactName: '',
    localContactPhone: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelation: '',
    medicalConditions: '',
    medications: '',
    allergies: '',
    dietaryRestrictions: '',
    travelInsurance: '',
    insuranceProvider: '',
    policyNumber: '',
  });

  useEffect(() => {
    // Get current user on component mount
    const getCurrentUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    
    getCurrentUser();
  }, []);

  const handleChange = (field: keyof OnboardingData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    if (error) setError('');
  };

  const completeOnboarding = async () => {
    if (!user) {
      setError('User not found');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      // Get current location
      let { status } = await Location.requestForegroundPermissionsAsync();
      let location = null;
      if (status === 'granted') {
        const currentLocation = await Location.getCurrentPositionAsync({});
        location = {
          latitude: currentLocation.coords.latitude,
          longitude: currentLocation.coords.longitude,
        };
      }

      // Update tourist record with additional details
      const { error: updateError } = await supabase
        .from('tourists')
        .update({
          age: parseInt(formData.age) || null,
          gender: formData.gender || null,
          nationality: formData.nationality || null,
          entry_date: formData.entryDate ? new Date(formData.entryDate).toISOString() : null,
          planned_exit_date: formData.plannedExitDate ? new Date(formData.plannedExitDate).toISOString() : null,
          visa_type: formData.visaType || null,
          purpose_of_visit: formData.purposeOfVisit || null,
          accommodation_address: formData.accommodationAddress || null,
          local_contact_name: formData.localContactName || null,
          local_contact_phone: formData.localContactPhone || null,
          emergency_contact_name: formData.emergencyContactName || null,
          emergency_contact_phone: formData.emergencyContactPhone || null,
          emergency_contact_relation: formData.emergencyContactRelation || null,
          medical_conditions: formData.medicalConditions || null,
          medications: formData.medications || null,
          allergies: formData.allergies || null,
          dietary_restrictions: formData.dietaryRestrictions || null,
          travel_insurance: formData.travelInsurance === 'yes',
          insurance_provider: formData.insuranceProvider || null,
          policy_number: formData.policyNumber || null,
          current_location: location ? `POINT(${location.longitude} ${location.latitude})` : null,
          onboarding_completed: true,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', user.id);

      if (updateError) {
        console.error('Onboarding update error:', updateError);
        setError('Failed to complete onboarding. Please try again.');
        return;
      }

      Alert.alert('Success', 'Profile completed successfully!', [
        { text: 'OK', onPress: () => router.replace('/(tabs)') }
      ]);
    } catch (error) {
      console.error('Onboarding error:', error);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <Ionicons name="person-add" size={60} color="#2563eb" />
          </View>
          <Text style={styles.title}>Complete Your Profile</Text>
          <Text style={styles.subtitle}>
            Help us provide you with personalized safety services
          </Text>
        </View>

        {error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <View style={styles.form}>
          {/* Personal Information Section */}
          <Text style={styles.sectionTitle}>Personal Information</Text>
          
          <View style={styles.inputContainer}>
            <Ionicons name="calendar-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Age"
              placeholderTextColor="#999"
              value={formData.age}
              onChangeText={(text) => handleChange('age', text.replace(/\D/g, ''))}
              keyboardType="numeric"
              maxLength={2}
            />
          </View>

          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Gender"
              placeholderTextColor="#999"
              value={formData.gender}
              onChangeText={(text) => handleChange('gender', text)}
            />
          </View>

          <View style={styles.inputContainer}>
            <Ionicons name="flag-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Nationality"
              placeholderTextColor="#999"
              value={formData.nationality}
              onChangeText={(text) => handleChange('nationality', text)}
              autoCapitalize="words"
            />
          </View>

          {/* Travel Details Section */}
          <Text style={styles.sectionTitle}>Travel Details</Text>

          <View style={styles.inputContainer}>
            <Ionicons name="airplane-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Entry Date (YYYY-MM-DD)"
              placeholderTextColor="#999"
              value={formData.entryDate}
              onChangeText={(text) => handleChange('entryDate', text)}
            />
          </View>

          <View style={styles.inputContainer}>
            <Ionicons name="exit-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Planned Exit Date (YYYY-MM-DD)"
              placeholderTextColor="#999"
              value={formData.plannedExitDate}
              onChangeText={(text) => handleChange('plannedExitDate', text)}
            />
          </View>

          <View style={styles.inputContainer}>
            <Ionicons name="document-text-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Visa Type (e.g., Tourist, Business)"
              placeholderTextColor="#999"
              value={formData.visaType}
              onChangeText={(text) => handleChange('visaType', text)}
              autoCapitalize="words"
            />
          </View>

          <View style={styles.inputContainer}>
            <Ionicons name="briefcase-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Purpose of Visit"
              placeholderTextColor="#999"
              value={formData.purposeOfVisit}
              onChangeText={(text) => handleChange('purposeOfVisit', text)}
              autoCapitalize="words"
            />
          </View>

          <View style={styles.inputContainer}>
            <Ionicons name="home-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Accommodation Address"
              placeholderTextColor="#999"
              value={formData.accommodationAddress}
              onChangeText={(text) => handleChange('accommodationAddress', text)}
              autoCapitalize="words"
              multiline
            />
          </View>

          {/* Emergency Contact Section */}
          <Text style={styles.sectionTitle}>Emergency Contact</Text>

          <View style={styles.inputContainer}>
            <Ionicons name="person-circle-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Emergency Contact Name"
              placeholderTextColor="#999"
              value={formData.emergencyContactName}
              onChangeText={(text) => handleChange('emergencyContactName', text)}
              autoCapitalize="words"
            />
          </View>

          <View style={styles.inputContainer}>
            <Ionicons name="call-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Emergency Contact Phone"
              placeholderTextColor="#999"
              value={formData.emergencyContactPhone}
              onChangeText={(text) => handleChange('emergencyContactPhone', text)}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputContainer}>
            <Ionicons name="heart-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Relationship (e.g., Parent, Spouse)"
              placeholderTextColor="#999"
              value={formData.emergencyContactRelation}
              onChangeText={(text) => handleChange('emergencyContactRelation', text)}
              autoCapitalize="words"
            />
          </View>

          {/* Medical Information Section */}
          <Text style={styles.sectionTitle}>Medical Information (Optional)</Text>

          <View style={styles.inputContainer}>
            <Ionicons name="medical-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Medical Conditions"
              placeholderTextColor="#999"
              value={formData.medicalConditions}
              onChangeText={(text) => handleChange('medicalConditions', text)}
              multiline
            />
          </View>

          <View style={styles.inputContainer}>
            <Ionicons name="fitness-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Current Medications"
              placeholderTextColor="#999"
              value={formData.medications}
              onChangeText={(text) => handleChange('medications', text)}
              multiline
            />
          </View>

          <View style={styles.inputContainer}>
            <Ionicons name="warning-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Allergies"
              placeholderTextColor="#999"
              value={formData.allergies}
              onChangeText={(text) => handleChange('allergies', text)}
              multiline
            />
          </View>

          {/* Travel Insurance Section */}
          <Text style={styles.sectionTitle}>Travel Insurance</Text>

          <View style={styles.inputContainer}>
            <Ionicons name="shield-checkmark-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Do you have travel insurance? (yes/no)"
              placeholderTextColor="#999"
              value={formData.travelInsurance}
              onChangeText={(text) => handleChange('travelInsurance', text.toLowerCase())}
              autoCapitalize="none"
            />
          </View>

          {formData.travelInsurance === 'yes' && (
            <>
              <View style={styles.inputContainer}>
                <Ionicons name="business-outline" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Insurance Provider"
                  placeholderTextColor="#999"
                  value={formData.insuranceProvider}
                  onChangeText={(text) => handleChange('insuranceProvider', text)}
                  autoCapitalize="words"
                />
              </View>

              <View style={styles.inputContainer}>
                <Ionicons name="card-outline" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Policy Number"
                  placeholderTextColor="#999"
                  value={formData.policyNumber}
                  onChangeText={(text) => handleChange('policyNumber', text)}
                />
              </View>
            </>
          )}

          <TouchableOpacity 
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={completeOnboarding}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Completing Profile...' : 'Complete Profile'}
            </Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>You can update this information later in your profile.</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e0f2fe',
    borderRadius: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  form: {
    width: '100%',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    marginTop: 20,
    paddingBottom: 5,
    borderBottomWidth: 2,
    borderBottomColor: '#2563eb',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    minHeight: 50,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    minHeight: 50,
    color: '#333',
    fontSize: 16,
    paddingVertical: 10,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  footerText: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
  },
  errorContainer: {
    backgroundColor: '#fee2e2',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#dc2626',
  },
  errorText: {
    color: '#dc2626',
    fontSize: 14,
  },
});