import test from 'node:test';
import assert from 'node:assert/strict';
import { routeTotals } from '../public/logic.js';
test('route progress includes the selected stop and preserves the source order', () => {
  const stops = [
    { minutes: 0, distance: 0 },
    { minutes: 6, distance: 400 },
    { minutes: 8, distance: 550 },
  ];
  assert.deepEqual(routeTotals(stops, 1), { minutes: 6, distance: 400 });
  assert.deepEqual(routeTotals(stops), { minutes: 14, distance: 950 });
  assert.equal(stops[1].minutes, 6);
});
test('invalid route selection cannot produce a misleading total', () =>
  assert.throws(
    () => routeTotals([{ minutes: 0, distance: 0 }], 2),
    RangeError,
  ));
