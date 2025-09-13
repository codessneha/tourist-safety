import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { testSupabaseConnection } from '../utils/testSupabase';

export default function TestConnectionScreen() {
  const [status, setStatus] = useState('Testing connection...');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      setStatus('Testing Supabase connection...');
      const result = await testSupabaseConnection();
      
      if (result.success) {
        setStatus('✅ Connection successful!');
      } else {
        setStatus('❌ Connection failed');
        const errorMessage = typeof result.error === 'object' && result.error !== null && 'message' in result.error 
          ? String(result.error.message) 
          : 'Unknown error';
        setError(errorMessage);
      }
    } catch (err: any) {
      setStatus('❌ Connection failed');
      setError(err?.message || 'Unknown error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connection Test</Text>
      <Text style={styles.status}>{status}</Text>
      
      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>Error: {error}</Text>
        </View>
      ) : null}

      <View style={styles.buttonContainer}>
        <Button 
          title={isLoading ? 'Testing...' : 'Test Again'} 
          onPress={testConnection} 
          disabled={isLoading}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  status: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
  errorBox: {
    backgroundColor: '#fee2e2',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  errorText: {
    color: '#dc2626',
  },
  buttonContainer: {
    marginTop: 20,
  },
});
