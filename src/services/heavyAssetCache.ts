const ASSET_URL = '/models/cargo_ship-v3.glb';
const CACHE_NAME = 'alberka-heavy-assets-v3';
let inFlight: Promise<ArrayBuffer> | null = null;

/** Read the model from persistent Cache Storage, filling it on first use. */
export function getCargoShipBinary(): Promise<ArrayBuffer> {
  if (inFlight) return inFlight;
  const task = (async () => {
    let cache: Cache | null = null;
    if ('caches' in window) {
      try {
        cache = await window.caches.open(CACHE_NAME);
        const cached = await cache.match(ASSET_URL);
        if (cached) return cached.arrayBuffer();
      } catch {
        cache = null;
      }
    }

    const response = await fetch(ASSET_URL, { cache: 'force-cache' });
    if (!response.ok) throw new Error(`Cargo ship model request failed (${response.status})`);
    if (cache) {
      try {
        await cache.put(ASSET_URL, response.clone());
      } catch {
        // Continue rendering if storage is unavailable or the device is out of space.
      }
    }
    return response.arrayBuffer();
  })();
  inFlight = task;
  void task.finally(() => {
    if (inFlight === task) inFlight = null;
  }).catch(() => {});
  return task;
}

/** Warm the persistent cache during idle time after the page has loaded. */
export function warmCargoShipCache(): void {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return;
  void getCargoShipBinary().catch(() => {});
}
