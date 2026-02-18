import React, { useRef, useState, useCallback, useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import MapView, { MAP_TYPES, UrlTile } from 'react-native-maps';

import TrailMapOverlay from './TrailMapOverlay';
import UserMarker from './UserMarker';
import StatusPanel from './StatusPanel';
import MapControls from './MapControls';
import ResortInfo from './ResortInfo';

import useLocation from '../hooks/useLocation';
import useNetworkStatus from '../hooks/useNetworkStatus';
import { preCacheTiles } from '../utils/tileCache';
import HOMEWOOD from '../constants/resorts';

// Bundled trail map image — users should place a calibrated trail map
// image at assets/maps/homewood-trail-map.png.
// For now we start with the overlay off until a map image is provided.
let trailMapImage = null;
try {
  trailMapImage = require('../../assets/maps/homewood-trail-map.png');
} catch {
  // Trail map image not yet bundled — overlay will be hidden
}

export default function SkiMap() {
  const mapRef = useRef(null);
  const resort = HOMEWOOD;

  const {
    location,
    heading,
    errorMsg,
    isTracking,
    startTracking,
    stopTracking,
  } = useLocation();

  const { isConnected } = useNetworkStatus();

  const [overlayVisible, setOverlayVisible] = useState(!!trailMapImage);
  const [overlayOpacity, setOverlayOpacity] = useState(0.8);
  const [isCaching, setIsCaching] = useState(false);

  // Start GPS tracking when the component mounts
  useEffect(() => {
    startTracking();
  }, [startTracking]);

  // Center the map camera on the user's current position
  const handleCenterUser = useCallback(() => {
    if (!location || !mapRef.current) return;

    mapRef.current.animateToRegion(
      {
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.008,
        longitudeDelta: 0.008,
      },
      500
    );
  }, [location]);

  // Toggle the trail map overlay on/off
  const handleToggleOverlay = useCallback(() => {
    if (!trailMapImage) {
      Alert.alert(
        'Trail Map Not Found',
        'Place a trail map image at assets/maps/homewood-trail-map.png and rebuild the app.\n\n' +
          'The image should be a high-resolution PNG of the Homewood trail map.',
        [{ text: 'OK' }]
      );
      return;
    }
    setOverlayVisible((prev) => !prev);
  }, []);

  // Download map tiles for offline use
  const handleCacheTiles = useCallback(async () => {
    if (isCaching) return;

    Alert.alert(
      'Download Offline Map',
      'Download map tiles for the Homewood area so you can use the map without internet?\n\nThis may use ~20-50MB of storage.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Download',
          onPress: async () => {
            setIsCaching(true);
            try {
              const result = await preCacheTiles(resort.overlay, [13, 14, 15, 16]);
              Alert.alert(
                'Download Complete',
                `Cached ${result.cached} of ${result.total} tiles for offline use.`
              );
            } catch (err) {
              Alert.alert('Download Failed', err.message);
            } finally {
              setIsCaching(false);
            }
          },
        },
      ]
    );
  }, [isCaching, resort.overlay]);

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        mapType={MAP_TYPES.TERRAIN}
        initialRegion={{
          latitude: resort.center.latitude,
          longitude: resort.center.longitude,
          ...resort.defaultZoom,
        }}
        showsCompass
        showsScale
        rotateEnabled
        pitchEnabled={false}
        toolbarEnabled={false}
      >
        {/* OpenStreetMap tiles as a fallback / offline layer */}
        <UrlTile
          urlTemplate="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maximumZ={17}
          tileSize={256}
          offlineMode={!isConnected}
        />

        {/* Trail map overlay */}
        {overlayVisible && trailMapImage && (
          <TrailMapOverlay
            overlay={resort.overlay}
            trailMapImage={trailMapImage}
            opacity={overlayOpacity}
          />
        )}

        {/* User position marker */}
        <UserMarker location={location} heading={heading} />
      </MapView>

      {/* Top status panel */}
      <StatusPanel
        location={location}
        isConnected={isConnected}
        isTracking={isTracking}
        errorMsg={errorMsg}
      />

      {/* Right-side control buttons */}
      <MapControls
        onCenterUser={handleCenterUser}
        onToggleOverlay={handleToggleOverlay}
        onCacheTiles={handleCacheTiles}
        overlayVisible={overlayVisible}
        isTracking={isTracking}
        isCaching={isCaching}
      />

      {/* Bottom resort info panel */}
      <ResortInfo resort={resort} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
});
