import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  RefreshControl 
} from 'react-native';
import { TriangleAlert as AlertTriangle, Clock, MapPin, CircleCheck as CheckCircle, Circle as XCircle, Bell, Filter } from 'lucide-react-native';
import { SupabaseService } from '@/services/supabase';

export default function AlertsScreen() {
  const [alerts, setAlerts] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [filterType, setFilterType] = useState('all'); // all, active, resolved

  useEffect(() => {
    loadAlerts();
  }, [filterType]);

  const loadAlerts = async () => {
    try {
      setRefreshing(true);
      const alertsData = await SupabaseService.getAlerts(filterType);
      setAlerts(alertsData);
    } catch (error) {
      console.error('Failed to load alerts:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    loadAlerts();
  };

  const getAlertColor = (severity) => {
    switch (severity) {
      case 'critical': return '#DC2626';
      case 'high': return '#EA580C';
      case 'medium': return '#D97706';
      default: return '#2563EB';
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'panic': return <AlertTriangle size={20} color="#DC2626" />;
      case 'geofence': return <MapPin size={20} color="#D97706" />;
      case 'weather': return <AlertTriangle size={20} color="#2563EB" />;
      case 'medical': return <AlertTriangle size={20} color="#DC2626" />;
      default: return <Bell size={20} color="#64748B" />;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'resolved': return <CheckCircle size={16} color="#059669" />;
      case 'active': return <AlertTriangle size={16} color="#DC2626" />;
      default: return <Clock size={16} color="#D97706" />;
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  const AlertCard = ({ alert }) => (
    <TouchableOpacity style={styles.alertCard}>
      <View style={styles.alertHeader}>
        {getAlertIcon(alert.type)}
        <View style={styles.alertTitleContainer}>
          <Text style={styles.alertTitle}>{alert.title}</Text>
          <View style={styles.alertMeta}>
            {getStatusIcon(alert.status)}
            <Text style={styles.alertTime}>{formatTime(alert.created_at)}</Text>
          </View>
        </View>
        <View style={[styles.severityBadge, { backgroundColor: getAlertColor(alert.severity) }]}>
          <Text style={styles.severityText}>{alert.severity.toUpperCase()}</Text>
        </View>
      </View>
      
      <Text style={styles.alertMessage}>{alert.message}</Text>
      
      {alert.location && (
        <View style={styles.locationInfo}>
          <MapPin size={14} color="#64748B" />
          <Text style={styles.locationText}>{alert.location}</Text>
        </View>
      )}
      
      {alert.response_time_minutes && (
        <View style={styles.responseTime}>
          <Clock size={14} color="#059669" />
          <Text style={styles.responseTimeText}>
            Responded in {alert.response_time_minutes} minutes
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const FilterButton = ({ type, label, active, onPress }) => (
    <TouchableOpacity
      style={[styles.filterButton, active && styles.filterButtonActive]}
      onPress={onPress}
    >
      <Text style={[styles.filterText, active && styles.filterTextActive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Safety Alerts</Text>
        <Text style={styles.headerSubtitle}>Monitor your safety notifications</Text>
      </View>

      <View style={styles.filterContainer}>
        <View style={styles.filterRow}>
          <Filter size={16} color="#64748B" />
          <Text style={styles.filterLabel}>Filter:</Text>
        </View>
        
        <View style={styles.filterButtons}>
          <FilterButton
            type="all"
            label="All"
            active={filterType === 'all'}
            onPress={() => setFilterType('all')}
          />
          <FilterButton
            type="active"
            label="Active"
            active={filterType === 'active'}
            onPress={() => setFilterType('active')}
          />
          <FilterButton
            type="resolved"
            label="Resolved"
            active={filterType === 'resolved'}
            onPress={() => setFilterType('resolved')}
          />
        </View>
      </View>

      <ScrollView
        style={styles.alertsList}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {alerts.length === 0 ? (
          <View style={styles.emptyState}>
            <Bell size={48} color="#CBD5E1" />
            <Text style={styles.emptyTitle}>No alerts found</Text>
            <Text style={styles.emptyMessage}>
              {filterType === 'all' 
                ? "You're all set! No safety alerts at this time."
                : `No ${filterType} alerts found.`}
            </Text>
          </View>
        ) : (
          alerts.map((alert, index) => (
            <AlertCard key={alert.id || index} alert={alert} />
          ))
        )}
        
        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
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
  filterContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748B',
    marginLeft: 6,
  },
  filterButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
  },
  filterButtonActive: {
    backgroundColor: '#2563EB',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748B',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  alertsList: {
    flex: 1,
    padding: 20,
  },
  alertCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  alertTitleContainer: {
    flex: 1,
    marginLeft: 12,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
  },
  alertMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  alertTime: {
    fontSize: 12,
    color: '#64748B',
    marginLeft: 6,
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  severityText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  alertMessage: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
    marginBottom: 12,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationText: {
    fontSize: 12,
    color: '#64748B',
    marginLeft: 6,
  },
  responseTime: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  responseTimeText: {
    fontSize: 12,
    color: '#059669',
    marginLeft: 6,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyMessage: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 280,
  },
  bottomPadding: {
    height: 20,
  },
});