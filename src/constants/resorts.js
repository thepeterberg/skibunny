// Homewood Mountain Resort, Tahoe CA
// Trail map image corners are calibrated to these GPS coordinates
// so the overlay aligns with real-world terrain.

const HOMEWOOD = {
  id: 'homewood',
  name: 'Homewood Mountain Resort',
  location: 'Lake Tahoe, California',

  // Center of the resort (used for initial map camera)
  center: {
    latitude: 39.0800,
    longitude: -120.1780,
  },

  // Base area (North Lodge along Highway 89)
  base: {
    latitude: 39.0827,
    longitude: -120.1755,
    elevation: 6230, // feet
  },

  // Summit (top of lift-serviced terrain)
  summit: {
    latitude: 39.075,
    longitude: -120.19,
    elevation: 7880, // feet
  },

  // Bounding box for the trail map overlay image.
  // These define the four corners where the trail map image is anchored.
  // Adjust these after calibrating against the actual trail map image.
  overlay: {
    north: 39.0920,
    south: 39.0650,
    east: -120.1550,
    west: -120.2050,
  },

  // Default camera zoom for the map
  defaultZoom: {
    latitudeDelta: 0.035,
    longitudeDelta: 0.035,
  },

  stats: {
    verticalDrop: 1650, // feet
    skiableAcres: 1260,
    runs: 66,
    lifts: 7,
    longestRun: '2 miles (Rainbow Ridge)',
    terrainBreakdown: {
      beginner: 15,
      intermediate: 50,
      advanced: 35,
    },
  },
};

export default HOMEWOOD;
