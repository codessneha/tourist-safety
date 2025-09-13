import React, { useState } from 'react';
import { View, StyleSheet, Text, Alert as RNAlert } from 'react-native';
import { PanicButton } from '@/components/PanicButton';
import { SupabaseService } from '@/services/supabase';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function EmergencyScreen() {
  const insets = useSafeAreaInsets();
  const [isSending, setIsSending] = useState(false);

  const handlePanicPress = async () => {
    try {
      setIsSending(true);
      await SupabaseService.createEmergencyAlert({
        type: 'panic_button',
        severity: 'critical',
        location: null // Will be handled by the service
      });
      
      RNAlert.alert(
        'Alert Sent',
        'Emergency services and your contacts have been notified. Help is on the way.',
        [{ text: 'OK' }]
      );
    } catch (error) {
      console.error('Failed to send emergency alert:', error);
      RNAlert.alert('Error', 'Failed to send emergency alert. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.content}>
        <Text style={styles.title}>Emergency Assistance</Text>
        <Text style={styles.subtitle}>Press the button below in case of emergency</Text>
        
        <View style={styles.buttonContainer}>
          <PanicButton 
            onPress={handlePanicPress}
            isActive={isSending}
          />
        </View>
        
        <Text style={styles.note}>
          This will notify emergency services and your emergency contacts with your current location.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonContainer: {
    marginVertical: 40,
  },
  note: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginTop: 20,
    paddingHorizontal: 20,
    lineHeight: 20,
  },
});
