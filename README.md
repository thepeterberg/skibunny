# SkiBunny - Ski Resort GPS Map

A mobile app that displays a ski resort trail map and shows your real-time GPS position on the mountain. Works both online and offline.

## Features

- **Live GPS Positioning** — See your location as a blue dot on the trail map with heading direction, altitude, and speed
- **Trail Map Overlay** — The resort trail map image is geo-referenced and overlaid on a terrain map so it aligns with real GPS coordinates
- **Offline Support** — Pre-download map tiles for the resort area so the map works without cell service on the mountain
- **Resort Info** — View resort stats: elevation, vertical drop, number of runs, terrain breakdown
- **Network Awareness** — Status indicator shows online/offline state; automatically uses cached tiles when offline

## Current Resort

**Homewood Mountain Resort** — Lake Tahoe, California
- Base: 6,230 ft / Summit: 7,880 ft
- 66 runs, 7 lifts, 1,260 skiable acres

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone (for development)

### Installation

```bash
npm install
```

### Running the App

```bash
# Start the Expo development server
npm start

# Or target a specific platform
npm run ios
npm run android
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS).

### Adding the Trail Map Image

1. Download the Homewood trail map from https://skihomewood.com/trailmap/ or https://skimap.org/skiareas/view/545
2. Save it as `assets/maps/homewood-trail-map.png`
3. Restart the app — the overlay toggle button will now work

### Google Maps API Key (optional)

For the best terrain map on Android, add a Google Maps API key:

1. Get an API key from https://console.cloud.google.com
2. Enable "Maps SDK for Android" and "Maps SDK for iOS"
3. Replace `YOUR_GOOGLE_MAPS_API_KEY_HERE` in `app.json`

Without an API key, the app falls back to OpenStreetMap tiles.

## Offline Usage

1. While connected to WiFi, tap the download button (bottom-right)
2. This caches OpenStreetMap tiles for the resort area at multiple zoom levels
3. The trail map image is bundled with the app and always available offline
4. GPS works without internet — it uses the phone's GPS hardware directly

## Project Structure

```
├── App.js                          # App entry point
├── app.json                        # Expo configuration & permissions
├── assets/maps/                    # Trail map images
├── src/
│   ├── components/
│   │   ├── SkiMap.js               # Main map screen (orchestrator)
│   │   ├── TrailMapOverlay.js      # Geo-referenced trail map image overlay
│   │   ├── UserMarker.js           # GPS position blue dot with heading
│   │   ├── StatusPanel.js          # Top bar: GPS, altitude, speed, connectivity
│   │   ├── MapControls.js          # Map action buttons (center, overlay, cache)
│   │   └── ResortInfo.js           # Expandable resort stats panel
│   ├── hooks/
│   │   ├── useLocation.js          # GPS tracking & heading hook
│   │   └── useNetworkStatus.js     # Online/offline detection hook
│   ├── constants/
│   │   └── resorts.js              # Resort data (coordinates, stats, overlay bounds)
│   └── utils/
│       └── tileCache.js            # Offline map tile download & caching
```

## Adding More Resorts

1. Add a new resort object in `src/constants/resorts.js` following the HOMEWOOD template
2. Include: center coordinates, base/summit coordinates, overlay bounds, and stats
3. Place the trail map image in `assets/maps/`
4. Update `SkiMap.js` to support resort selection

## Tech Stack

- **React Native** + **Expo** — Cross-platform mobile framework
- **react-native-maps** — Map view with overlay support
- **expo-location** — GPS tracking with high-accuracy mode
- **expo-file-system** — Tile caching for offline use
- **@react-native-community/netinfo** — Network connectivity detection
