import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { 
  Fingerprint, 
  QrCode, 
  Shield, 
  ExternalLink,
  Copy
} from 'lucide-react-native';

export function NFTDisplay({ touristId, blockchainHash }) {
  const handleViewOnBlockchain = () => {
    // Open blockchain explorer - mock implementation
    console.log('Opening blockchain explorer for:', blockchainHash);
  };

  const handleCopyHash = () => {
    // Copy hash to clipboard - mock implementation
    console.log('Copying hash to clipboard:', blockchainHash);
  };

  const handleShowQR = () => {
    // Show QR code modal - mock implementation
    console.log('Showing QR code for:', touristId);
  };

  const formatHash = (hash) => {
    if (!hash) return 'Generating...';
    return `${hash.substring(0, 6)}...${hash.substring(hash.length - 6)}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Fingerprint size={24} color="#2563EB" />
        <View style={styles.headerText}>
          <Text style={styles.title}>Digital Tourist ID</Text>
          <Text style={styles.subtitle}>Blockchain-secured identity</Text>
        </View>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>VERIFIED</Text>
        </View>
      </View>

      <View style={styles.idCard}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Northeast India Tourism</Text>
          <Text style={styles.cardSubtitle}>Digital Identity Card</Text>
        </View>

        <View style={styles.cardBody}>
          <View style={styles.idField}>
            <Text style={styles.fieldLabel}>Tourist ID</Text>
            <Text style={styles.fieldValue}>{touristId}</Text>
          </View>

          <View style={styles.idField}>
            <Text style={styles.fieldLabel}>Blockchain Hash</Text>
            <View style={styles.hashContainer}>
              <Text style={styles.hashValue}>{formatHash(blockchainHash)}</Text>
              <TouchableOpacity 
                style={styles.copyButton}
                onPress={handleCopyHash}
              >
                <Copy size={12} color="#64748B" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.idField}>
            <Text style={styles.fieldLabel}>Issue Date</Text>
            <Text style={styles.fieldValue}>
              {new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </Text>
          </View>

          <View style={styles.idField}>
            <Text style={styles.fieldLabel}>Valid Until</Text>
            <Text style={styles.fieldValue}>
              {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </Text>
          </View>
        </View>

        <View style={styles.securityFeatures}>
          <View style={styles.featureItem}>
            <Shield size={12} color="#059669" />
            <Text style={styles.featureText}>Immutable Record</Text>
          </View>
          <View style={styles.featureItem}>
            <Fingerprint size={12} color="#059669" />
            <Text style={styles.featureText}>Biometric Linked</Text>
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={handleShowQR}
        >
          <QrCode size={16} color="#2563EB" />
          <Text style={styles.actionText}>Show QR Code</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={handleViewOnBlockchain}
        >
          <ExternalLink size={16} color="#2563EB" />
          <Text style={styles.actionText}>View on Blockchain</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoPanel}>
        <Text style={styles.infoTitle}>About Your Digital ID</Text>
        <Text style={styles.infoText}>
          Your digital tourist ID is secured on the blockchain, making it tamper-proof and instantly verifiable by authorities. This ensures your identity and travel credentials are always protected and accessible.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerText: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  subtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  statusBadge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#059669',
  },
  idCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardHeader: {
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
    textAlign: 'center',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  cardBody: {
    marginBottom: 12,
  },
  idField: {
    marginBottom: 12,
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  fieldValue: {
    fontSize: 14,
    color: '#1E293B',
    fontWeight: '500',
  },
  hashContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hashValue: {
    fontSize: 14,
    color: '#1E293B',
    fontWeight: '500',
    fontFamily: 'monospace',
  },
  copyButton: {
    marginLeft: 8,
    padding: 4,
  },
  securityFeatures: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    fontSize: 10,
    color: '#059669',
    marginLeft: 4,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2563EB',
    marginLeft: 6,
  },
  infoPanel: {
    backgroundColor: '#F1F5F9',
    padding: 12,
    borderRadius: 8,
  },
  infoTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 6,
  },
  infoText: {
    fontSize: 11,
    color: '#475569',
    lineHeight: 16,
  },
});