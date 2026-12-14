import type { Vehicle } from '../data/vehicles';

/** A vehicle marked Sold stays visible on the site for this long, flagged as Unavailable. */
export const UNAVAILABLE_GRACE_DAYS = 7;
const GRACE_MS = UNAVAILABLE_GRACE_DAYS * 24 * 60 * 60 * 1000;

type AvailabilityFields = Pick<Vehicle, 'status' | 'unavailableAt'>;

export function isMarkedUnavailable(vehicle: AvailabilityFields): boolean {
  return vehicle.status === 'Sold';
}

function parseTimestamp(value?: string | null): number | null {
  if (!value) return null;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : null;
}

/**
 * True only while a Sold vehicle is inside its 7-day visibility window.
 * Legacy Sold documents without a timestamp are treated as already expired.
 */
export function isUnavailableGraceActive(vehicle: AvailabilityFields, now = Date.now()): boolean {
  if (!isMarkedUnavailable(vehicle)) return false;
  const markedAt = parseTimestamp(vehicle.unavailableAt);
  if (markedAt === null) return false;
  return now - markedAt < GRACE_MS;
}

export function hasUnavailableGraceExpired(vehicle: AvailabilityFields, now = Date.now()): boolean {
  return isMarkedUnavailable(vehicle) && !isUnavailableGraceActive(vehicle, now);
}

/** User-facing status: "Sold" is never shown to buyers — it reads "Unavailable". */
export function displayStatus(vehicle: AvailabilityFields): string {
  return isMarkedUnavailable(vehicle) ? 'Unavailable' : vehicle.status;
}
