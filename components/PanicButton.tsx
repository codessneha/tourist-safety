import React, { useState } from 'react';
import { 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  View,
  Alert
} from 'react-native';
import { TriangleAlert as AlertTriangle, Phone } from 'lucide-react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  withSequence,
  withTiming
} from 'react-native-reanimated';

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

interface PanicButtonProps {
  onPress: () => void;
  style?: object;
  isActive?: boolean;
}

export function PanicButton({ onPress, style, isActive = false }: PanicButtonProps) {
  const [isPressed, setIsPressed] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  
  const scale = useSharedValue(1);
  const pulse = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: 1.5 - pulse.value * 0.5,
  }));

  React.useEffect(() => {
    // Continuous pulse animation
    pulse.value = withSequence(
      withTiming(1.3, { duration: 1000 }),
      withTiming(1, { duration: 1000 })
    );
    
    const interval = setInterval(() => {
      pulse.value = withSequence(
        withTiming(1.3, { duration: 1000 }),
        withTiming(1, { duration: 1000 })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handlePressIn = () => {
    setIsPressed(true);
    scale.value = withSpring(0.9);
  };

  const handlePressOut = () => {
    setIsPressed(false);
    scale.value = withSpring(1);
  };

  const handlePress = () => {
    // Haptic feedback would go here
    // Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    
    Alert.alert(
      '🚨 EMERGENCY ALERT',
      'This will immediately notify emergency services and your contacts. Are you in immediate danger?',
      [
        { 
          text: 'Cancel', 
          style: 'cancel',
          onPress: () => setCountdown(null)
        },
        { 
          text: 'EMERGENCY', 
          style: 'destructive',
          onPress: confirmEmergency
        }
      ]
    );
  };

  const confirmEmergency = () => {
    // Start 10-second countdown before auto-calling emergency services
    let count = 10;
    setCountdown(count);
    
    const countdownInterval = setInterval(() => {
      count -= 1;
      setCountdown(count);
      
      if (count <= 0) {
        clearInterval(countdownInterval);
        setCountdown(null);
        triggerEmergencyAlert();
      }
    }, 1000);

    // Show cancel option
    Alert.alert(
      'Emergency Alert Triggered',
      `Emergency services will be called in ${count} seconds. Tap "Cancel" if this was accidental.`,
      [
        { 
          text: 'Cancel Alert', 
          onPress: () => {
            clearInterval(countdownInterval);
            setCountdown(null);
          }
        },
        { 
          text: 'Call Now', 
          onPress: () => {
            clearInterval(countdownInterval);
            setCountdown(null);
            triggerEmergencyAlert();
          }
        }
      ]
    );
  };

  const triggerEmergencyAlert = () => {
    onPress?.();
    
    Alert.alert(
      '🚨 EMERGENCY ALERT SENT',
      '• Emergency services notified\n• Location shared with contacts\n• Authorities are being dispatched\n\nHelp is on the way! Stay calm and stay safe.',
      [{ text: 'OK' }]
    );
  };

  return (
    <View style={[styles.container, style]}>
      {/* Pulse animation background */}
      <Animated.View style={[styles.pulseRing, pulseStyle]} />
      
      <View style={styles.buttonContainer}>
        {/* Main panic button */}
        <AnimatedTouchableOpacity
          style={[
            styles.panicButton,
            (isActive || isPressed) ? styles.panicButtonActive : {},
            animatedStyle
          ]}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={handlePress}
          activeOpacity={0.8}
        >
          <View style={styles.iconContainer}>
            <Phone size={24} color="white" />
          </View>
          <Text style={styles.buttonText}>SOS</Text>
          <Text style={styles.subText}>EMERGENCY</Text>
          
          {countdown && (
            <View style={styles.countdownOverlay}>
              <Text style={styles.countdownText}>{countdown}</Text>
            </View>
          )}
        </AnimatedTouchableOpacity>
        
        {/* Quick call button */}
        <TouchableOpacity style={styles.quickCallButton}>
          <Phone size={16} color="#FFFFFF" />
          <Text style={styles.quickCallText}>Call 112</Text>
        </TouchableOpacity>
        
        {/* Instructions */}
        <Text style={styles.instructionText}>
          Hold for 3 seconds{'\n'}for emergency alert
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#DC2626',
  },
  buttonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    padding: 20,
  },
  panicButton: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  panicButtonActive: {
    transform: [{ scale: 0.95 }],
    backgroundColor: '#B91C1C',
  },
  iconContainer: {
    marginBottom: 4,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 1,
  },
  subText: {
    fontSize: 8,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 2,
    opacity: 0.9,
  },
  countdownOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 50,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countdownText: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  quickCallButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EA580C',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 16,
  },
  quickCallText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 6,
  },
  instructionText: {
    fontSize: 11,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 16,
  },
});