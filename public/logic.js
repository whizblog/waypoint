export function routeTotals(stops, through = stops.length - 1) {
  if (!Number.isInteger(through) || through < 0 || through >= stops.length)
    throw new RangeError('Invalid route stop.');
  return stops.slice(0, through + 1).reduce(
    (sum, s) => ({
      minutes: sum.minutes + s.minutes,
      distance: sum.distance + s.distance,
    }),
    { minutes: 0, distance: 0 },
  );
}
