import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function StatusPanel({ location, isConnected, isTracking, errorMsg }) {
  const altitude = location?.altitude;
  const speed = location?.speed;
  const accuracy = location?.accuracy;

  // Convert meters to feet for altitude display
  const altitudeFt = altitude != null ? Math.round(altitude * 3.28084) : null;
  // Convert m/s to mph for speed
  const speedMph = speed != null && speed > 0.5 ? (speed * 2.23694).toFixed(1) : null;

  return (
    <View style={styles.container}>
      {errorMsg ? (
        <View style={styles.row}>
          <Ionicons name="warning" size={14} color="#FF6B6B" />
          <Text style={styles.errorText} numberOfLines={2}>{errorMsg}</Text>
        </View>
      ) : null}

      <View style={styles.row}>
        {/* Connection status */}
        <View style={styles.chip}>
          <Ionicons
            name={isConnected ? 'wifi' : 'cloud-offline'}
            size={14}
            color={isConnected ? '#4CAF50' : '#FF9800'}
          />
          <Text style={styles.chipText}>
            {isConnected ? 'Online' : 'Offline'}
          </Text>
        </View>

        {/* GPS status */}
        <View style={styles.chip}>
          <Ionicons
            name={isTracking ? 'navigate' : 'navigate-outline'}
            size={14}
            color={isTracking ? '#4285F4' : '#999'}
          />
          <Text style={styles.chipText}>
            {isTracking
              ? accuracy != null
                ? `±${Math.round(accuracy)}m`
                : 'GPS Active'
              : 'GPS Off'}
          </Text>
        </View>

        {/* Altitude */}
        {altitudeFt != null && (
          <View style={styles.chip}>
            <Ionicons name="arrow-up" size={14} color="#666" />
            <Text style={styles.chipText}>{altitudeFt} ft</Text>
          </View>
        )}

        {/* Speed */}
        {speedMph != null && (
          <View style={styles.chip}>
            <Ionicons name="speedometer" size={14} color="#666" />
            <Text style={styles.chipText}>{speedMph} mph</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    left: 10,
    right: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: 12,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  errorText: {
    fontSize: 11,
    color: '#FF6B6B',
    marginLeft: 4,
    flex: 1,
  },
});
