import { useEffect, useState } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';
import { supabase } from '@/services/supabase';

export default function RootLayout() {
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    // Check if we're already on the auth screen
    const inAuthGroup = segments[0] === '(auth)';
    
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      console.log('Auth state changed:', event);
      
      if (event === 'SIGNED_IN' && session) {
        // Redirect to main app if signed in
        router.replace('/(tabs)');
      } else if (event === 'SIGNED_OUT' && !inAuthGroup) {
        // Only redirect to login if not already on an auth screen
        router.replace('/(auth)/login');
      } else if (event === 'INITIAL_SESSION') {
        // Handle initial session check
        if (session) {
          // User is logged in, go to main app
          const inTabsGroup = segments[0] === '(tabs)';
          if (!inTabsGroup) {
            router.replace('/(tabs)');
          }
        } else {
          // User is not logged in, go to login
          if (!inAuthGroup) {
            router.replace('/(auth)/login');
          }
        }
      }
      
      setIsLoading(false);
    });

    // Initial check - this will trigger the INITIAL_SESSION event above
    supabase.auth.getSession().then(({ data: { session } }) => {
      // The auth state listener will handle the navigation
      // Just ensure loading is set to false if no events are triggered
      if (!session && inAuthGroup) {
        setIsLoading(false);
      }
    });

    // Cleanup subscription on unmount
    return () => {
      subscription?.unsubscribe();
    };
  }, [segments]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </View>
  );
}
