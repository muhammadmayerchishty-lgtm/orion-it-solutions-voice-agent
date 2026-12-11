import { readFileSync, statSync } from 'node:fs';

const roomsSource = new URL('../src/haunted/rooms.ts', import.meta.url);
const publicDirectory = new URL('../public/', import.meta.url);
const sizeLimit = 1_500_000;

try {
  const source = readFileSync(roomsSource, 'utf8');
  const roomImages = source.matchAll(/\bimage:\s*['"](\/images\/rooms\/[a-z0-9-]+\.jpg)['"]/g);
  let imageCount = 0;

  for (const [, image] of roomImages) {
    imageCount += 1;
    try {
      const asset = statSync(new URL(image.slice(1), publicDirectory));
      if (!asset.isFile()) {
        console.warn(`[assets] Missing room image: ${image}`);
      } else if (asset.size > sizeLimit) {
        console.warn(`[assets] Room image exceeds 1.5 MB: ${image} (${asset.size} bytes)`);
      }
    } catch (error) {
      if (error.code === 'ENOENT') {
        console.warn(`[assets] Missing room image: ${image}`);
      } else {
        console.warn(`[assets] Could not check ${image}: ${error.message}`);
      }
    }
  }

  if (imageCount === 0) {
    console.warn('[assets] No room image declarations found in rooms.ts.');
  }
} catch (error) {
  console.warn(`[assets] Could not read the room inventory: ${error.message}`);
}
