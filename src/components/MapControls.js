import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function MapControls({
  onCenterUser,
  onToggleOverlay,
  onCacheTiles,
  overlayVisible,
  isTracking,
  isCaching,
}) {
  return (
    <View style={styles.container}>
      {/* Center on user location */}
      <TouchableOpacity
        style={[styles.button, !isTracking && styles.buttonDisabled]}
        onPress={onCenterUser}
        disabled={!isTracking}
      >
        <Ionicons
          name="locate"
          size={22}
          color={isTracking ? '#4285F4' : '#BBB'}
        />
      </TouchableOpacity>

      {/* Toggle trail map overlay */}
      <TouchableOpacity
        style={[styles.button, overlayVisible && styles.buttonActive]}
        onPress={onToggleOverlay}
      >
        <Ionicons
          name="map"
          size={22}
          color={overlayVisible ? '#FFFFFF' : '#333'}
        />
      </TouchableOpacity>

      {/* Download tiles for offline use */}
      <TouchableOpacity
        style={styles.button}
        onPress={onCacheTiles}
        disabled={isCaching}
      >
        {isCaching ? (
          <ActivityIndicator size="small" color="#4285F4" />
        ) : (
          <Ionicons name="download" size={22} color="#333" />
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 12,
    bottom: 100,
    gap: 10,
  },
  button: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  buttonActive: {
    backgroundColor: '#4285F4',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
});
