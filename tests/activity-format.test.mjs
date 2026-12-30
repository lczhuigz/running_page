import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createServer } from 'vite';

const vite = await createServer({
  server: { middlewareMode: true, ws: false, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
after(() => vite.close());

const { formatSpeed, isCyclingActivity, speedInUnitPerHour } =
  await vite.ssrLoadModule('/src/core/sport.ts');
const classic = await vite.ssrLoadModule('/src/themes/classic/utils/utils.ts');

test('cycling sport types are distinguished from pace-based sports', () => {
  for (const type of ['Ride', 'VirtualRide', 'cycling']) {
    assert.equal(isCyclingActivity(type), true, type);
    assert.equal(isCyclingActivity({ type }), true, type);
  }
  for (const type of ['Run', 'Walk', 'Hike', 'Hiking', 'Swim']) {
    assert.equal(isCyclingActivity(type), false, type);
  }
  assert.equal(isCyclingActivity({}), false);
  assert.equal(isCyclingActivity(null), false);
});

test('speed formatting converts m/s to km/h and handles missing speed', () => {
  assert.equal(formatSpeed(5), '18.0');
  assert.equal(formatSpeed(0), '-');
  assert.equal(formatSpeed(-1), '-');
  assert.equal(speedInUnitPerHour(5), 18);
});

test('classic helpers show cycling as speed while keeping running pace', () => {
  assert.equal(classic.formatSpeed(5), '18.0');
  assert.equal(classic.speedInUnitPerHour(5), 18);
  assert.equal(classic.formatPace(5), `3'20"`);
  assert.equal(classic.isCyclingActivity({ type: 'Ride' }), true);
  assert.equal(classic.isCyclingActivity({ type: 'Run' }), false);
});
