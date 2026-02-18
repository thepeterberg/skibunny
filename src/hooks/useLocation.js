import { useState, useEffect, useRef, useCallback } from 'react';
import * as Location from 'expo-location';

const LOCATION_OPTIONS = {
  accuracy: Location.Accuracy.BestForNavigation,
  distanceInterval: 2, // Update every 2 meters of movement
  timeInterval: 1000,  // Or every 1 second
};

export default function useLocation() {
  const [location, setLocation] = useState(null);
  const [heading, setHeading] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [permissionStatus, setPermissionStatus] = useState(null);
  const [isTracking, setIsTracking] = useState(false);

  const locationSubscription = useRef(null);
  const headingSubscription = useRef(null);

  const requestPermission = useCallback(async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setPermissionStatus(status);

      if (status !== 'granted') {
        setErrorMsg('Location permission denied. Enable it in Settings to see your position on the map.');
        return false;
      }

      setErrorMsg(null);
      return true;
    } catch (err) {
      setErrorMsg(`Permission error: ${err.message}`);
      return false;
    }
  }, []);

  const startTracking = useCallback(async () => {
    const granted = await requestPermission();
    if (!granted) return;

    try {
      // Get an initial fix quickly
      const initialLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setLocation(initialLocation.coords);

      // Start continuous high-accuracy tracking
      locationSubscription.current = await Location.watchPositionAsync(
        LOCATION_OPTIONS,
        (loc) => {
          setLocation(loc.coords);
        }
      );

      // Track compass heading for the user marker direction
      headingSubscription.current = await Location.watchHeadingAsync((h) => {
        setHeading(h.trueHeading ?? h.magHeading);
      });

      setIsTracking(true);
    } catch (err) {
      setErrorMsg(`Location error: ${err.message}`);
    }
  }, [requestPermission]);

  const stopTracking = useCallback(() => {
    if (locationSubscription.current) {
      locationSubscription.current.remove();
      locationSubscription.current = null;
    }
    if (headingSubscription.current) {
      headingSubscription.current.remove();
      headingSubscription.current = null;
    }
    setIsTracking(false);
  }, []);

  // Clean up subscriptions on unmount
  useEffect(() => {
    return () => {
      stopTracking();
    };
  }, [stopTracking]);

  return {
    location,       // { latitude, longitude, altitude, speed, accuracy }
    heading,        // degrees from true north
    errorMsg,
    permissionStatus,
    isTracking,
    startTracking,
    stopTracking,
  };
}
