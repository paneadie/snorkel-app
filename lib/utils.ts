import type { Conditions, ConditionRating } from './types';

export function haversineDistance(
  lat1: number, lng1: number,
  lat2: number, lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(a));
}

export function rateConditions(conditions: Conditions): ConditionRating {
  const { waveHeight, windSpeed, visibility } = conditions;

  if (waveHeight <= 0.4 && windSpeed <= 15 && visibility >= 10000) return 'great';
  if (waveHeight <= 0.8 && windSpeed <= 25 && visibility >= 5000) return 'good';
  if (waveHeight <= 1.5 && windSpeed <= 35 && visibility >= 2000) return 'fair';
  return 'poor';
}

export const ratingConfig: Record<ConditionRating, { label: string; colour: string; bg: string }> = {
  great: { label: 'Great', colour: 'text-emerald-700', bg: 'bg-emerald-100' },
  good:  { label: 'Good',  colour: 'text-sky-700',     bg: 'bg-sky-100'     },
  fair:  { label: 'Fair',  colour: 'text-amber-700',   bg: 'bg-amber-100'   },
  poor:  { label: 'Poor',  colour: 'text-red-700',     bg: 'bg-red-100'     },
};

export function windDirectionLabel(deg: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
}

export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)}m`;
  return `${km.toFixed(1)}km`;
}

export function formatTideTime(dt: number): string {
  return new Date(dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Per-metric snorkel ratings
export function rateWaves(height: number): ConditionRating {
  if (height <= 0.3) return 'great';
  if (height <= 0.7) return 'good';
  if (height <= 1.2) return 'fair';
  return 'poor';
}

export function rateWind(speed: number): ConditionRating {
  if (speed <= 10) return 'great';
  if (speed <= 20) return 'good';
  if (speed <= 30) return 'fair';
  return 'poor';
}

export function rateVisibility(metres: number): ConditionRating {
  if (metres >= 15000) return 'great';
  if (metres >= 8000) return 'good';
  if (metres >= 3000) return 'fair';
  return 'poor';
}

export function rateSwell(height: number): ConditionRating {
  if (height <= 0.3) return 'great';
  if (height <= 0.6) return 'good';
  if (height <= 1.0) return 'fair';
  return 'poor';
}

export function ratePeriod(seconds: number): ConditionRating {
  // Longer period = bigger energy = worse for snorkelling
  if (seconds <= 6)  return 'great';
  if (seconds <= 10) return 'good';
  if (seconds <= 14) return 'fair';
  return 'poor';
}
