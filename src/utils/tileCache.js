import * as FileSystem from 'expo-file-system';

const TILE_CACHE_DIR = `${FileSystem.cacheDirectory}map-tiles/`;

// Ensure the cache directory exists
async function ensureCacheDir() {
  const dirInfo = await FileSystem.getInfoAsync(TILE_CACHE_DIR);
  if (!dirInfo.exists) {
    await FileSystem.makeDirectoryAsync(TILE_CACHE_DIR, { intermediates: true });
  }
}

// Convert a tile URL to a safe local filename
function tileUrlToFilename(url) {
  return url
    .replace(/https?:\/\//, '')
    .replace(/[^a-zA-Z0-9]/g, '_') + '.png';
}

// Get a cached tile, or download and cache it
export async function getCachedTile(url) {
  await ensureCacheDir();

  const filename = tileUrlToFilename(url);
  const localUri = TILE_CACHE_DIR + filename;

  const fileInfo = await FileSystem.getInfoAsync(localUri);
  if (fileInfo.exists) {
    return localUri;
  }

  try {
    const download = await FileSystem.downloadAsync(url, localUri);
    return download.uri;
  } catch {
    // If download fails (offline), return null — map will show blank tile
    return null;
  }
}

// Pre-cache tiles for a bounding box at specific zoom levels.
// Uses OpenStreetMap tile numbering: https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames
export async function preCacheTiles(bounds, zoomLevels = [13, 14, 15, 16]) {
  await ensureCacheDir();

  const tileUrls = [];

  for (const zoom of zoomLevels) {
    const minTileX = lonToTileX(bounds.west, zoom);
    const maxTileX = lonToTileX(bounds.east, zoom);
    const minTileY = latToTileY(bounds.north, zoom); // north = smaller Y
    const maxTileY = latToTileY(bounds.south, zoom);

    for (let x = minTileX; x <= maxTileX; x++) {
      for (let y = minTileY; y <= maxTileY; y++) {
        const url = `https://tile.openstreetmap.org/${zoom}/${x}/${y}.png`;
        tileUrls.push(url);
      }
    }
  }

  let cached = 0;
  const total = tileUrls.length;

  // Download in batches to avoid overwhelming the network
  const batchSize = 10;
  for (let i = 0; i < tileUrls.length; i += batchSize) {
    const batch = tileUrls.slice(i, i + batchSize);
    const results = await Promise.allSettled(
      batch.map((url) => getCachedTile(url))
    );
    cached += results.filter((r) => r.status === 'fulfilled' && r.value).length;
  }

  return { cached, total };
}

// Get the total size of cached tiles
export async function getCacheSize() {
  try {
    await ensureCacheDir();
    const files = await FileSystem.readDirectoryAsync(TILE_CACHE_DIR);
    let totalSize = 0;
    for (const file of files) {
      const info = await FileSystem.getInfoAsync(TILE_CACHE_DIR + file);
      if (info.exists && info.size) {
        totalSize += info.size;
      }
    }
    return totalSize;
  } catch {
    return 0;
  }
}

// Clear the tile cache
export async function clearCache() {
  try {
    await FileSystem.deleteAsync(TILE_CACHE_DIR, { idempotent: true });
  } catch {
    // Ignore errors
  }
}

// --- Tile math helpers ---
function lonToTileX(lon, zoom) {
  return Math.floor(((lon + 180) / 360) * Math.pow(2, zoom));
}

function latToTileY(lat, zoom) {
  const latRad = (lat * Math.PI) / 180;
  return Math.floor(
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) *
      Math.pow(2, zoom)
  );
}
