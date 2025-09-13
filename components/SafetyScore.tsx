import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Shield, TrendingUp, TrendingDown } from 'lucide-react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle,
  withTiming,
  withSpring
} from 'react-native-reanimated';

export function SafetyScore({ score, isTracking, style }) {
  const animatedScore = useSharedValue(0);
  
  React.useEffect(() => {
    animatedScore.value = withTiming(score, { duration: 1000 });
  }, [score]);

  const getSafetyLevel = (score) => {
    if (score >= 85) return { level: 'Excellent', color: '#059669' };
    if (score >= 70) return { level: 'Good', color: '#22C55E' };
    if (score >= 55) return { level: 'Fair', color: '#D97706' };
    if (score >= 40) return { level: 'Poor', color: '#EA580C' };
    return { level: 'Critical', color: '#DC2626' };
  };

  const getTrendIcon = (score) => {
    // Mock trend calculation - replace with actual trend data
    const trend = score >= 70 ? 'up' : 'down';
    return trend === 'up' ? 
      <TrendingUp size={12} color="#059669" /> : 
      <TrendingDown size={12} color="#DC2626" />;
  };

  const safetyData = getSafetyLevel(score);
  
  const progressStyle = useAnimatedStyle(() => ({
    width: `${animatedScore.value}%`,
  }));

  const getScoreFactors = (score) => {
    // Mock factors - replace with actual calculation factors
    return [
      { name: 'Location Risk', value: 'Low', impact: '+20' },
      { name: 'Weather', value: 'Good', impact: '+15' },
      { name: 'Time of Day', value: 'Safe Hours', impact: '+10' },
      { name: 'Group Status', value: 'Solo', impact: '-5' }
    ];
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.header}>
        <Shield size={20} color={safetyData.color} />
        <Text style={styles.title}>Safety Score</Text>
        {isTracking && <View style={styles.trackingIndicator} />}
      </View>

      <View style={styles.scoreDisplay}>
        <Text style={[styles.scoreNumber, { color: safetyData.color }]}>
          {score}
        </Text>
        <View style={styles.scoreInfo}>
          <View style={styles.levelContainer}>
            <Text style={[styles.level, { color: safetyData.color }]}>
              {safetyData.level}
            </Text>
            {getTrendIcon(score)}
          </View>
          <Text style={styles.scoreSubtext}>out of 100</Text>
        </View>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <Animated.View 
            style={[
              styles.progressBar, 
              { backgroundColor: safetyData.color },
              progressStyle
            ]} 
          />
        </View>
        <View style={styles.progressLabels}>
          <Text style={styles.progressLabel}>0</Text>
          <Text style={styles.progressLabel}>50</Text>
          <Text style={styles.progressLabel}>100</Text>
        </View>
      </View>

      <View style={styles.factors}>
        <Text style={styles.factorsTitle}>Contributing Factors</Text>
        {getScoreFactors(score).map((factor, index) => (
          <View key={index} style={styles.factorItem}>
            <Text style={styles.factorName}>{factor.name}</Text>
            <View style={styles.factorValue}>
              <Text style={styles.factorValueText}>{factor.value}</Text>
              <Text style={[
                styles.factorImpact,
                { color: factor.impact.startsWith('+') ? '#059669' : '#DC2626' }
              ]}>
                {factor.impact}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {!isTracking && (
        <View style={styles.warningContainer}>
          <Text style={styles.warningText}>
            ⚠️ Location tracking disabled
          </Text>
          <Text style={styles.warningSubtext}>
            Enable tracking for accurate safety monitoring
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    minWidth: 280,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginLeft: 8,
    flex: 1,
  },
  trackingIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22C55E',
  },
  scoreDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  scoreNumber: {
    fontSize: 36,
    fontWeight: '800',
    marginRight: 12,
  },
  scoreInfo: {
    flex: 1,
  },
  levelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  level: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 6,
  },
  scoreSubtext: {
    fontSize: 12,
    color: '#64748B',
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressTrack: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    fontSize: 10,
    color: '#94A3B8',
  },
  factors: {
    marginTop: 8,
  },
  factorsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 8,
  },
  factorItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  factorName: {
    fontSize: 12,
    color: '#64748B',
    flex: 1,
  },
  factorValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  factorValueText: {
    fontSize: 12,
    color: '#1E293B',
    marginRight: 8,
  },
  factorImpact: {
    fontSize: 11,
    fontWeight: '600',
    minWidth: 24,
    textAlign: 'right',
  },
  warningContainer: {
    backgroundColor: '#FEF3C7',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  warningText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#92400E',
    marginBottom: 2,
  },
  warningSubtext: {
    fontSize: 11,
    color: '#A16207',
  },
});