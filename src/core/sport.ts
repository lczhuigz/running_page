const CYCLING_TYPES = new Set(['Ride', 'VirtualRide', 'cycling']);

export function isCyclingActivity(
  activity: { type?: string | null } | string | null | undefined
): boolean {
  const type = typeof activity === 'string' ? activity : activity?.type;
  return !!type && CYCLING_TYPES.has(type);
}

export function speedInUnitPerHour(
  speedMetersPerSecond: number,
  metersPerUnit = 1000
): number {
  return (speedMetersPerSecond * 3600) / metersPerUnit;
}

export function formatSpeed(
  speedMetersPerSecond: number,
  metersPerUnit = 1000
): string {
  if (!Number.isFinite(speedMetersPerSecond) || speedMetersPerSecond <= 0) {
    return '-';
  }
  return speedInUnitPerHour(speedMetersPerSecond, metersPerUnit).toFixed(1);
}
