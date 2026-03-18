import type { Spot } from './types';

const KEY = 'snorkel_spot_cache';

function getCache(): Record<string, Spot> {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
}

export function cacheSpot(spot: Spot): void {
  if (typeof window === 'undefined') return;
  const cache = getCache();
  cache[spot.id] = spot;
  sessionStorage.setItem(KEY, JSON.stringify(cache));
}

export function getCachedSpot(id: string): Spot | null {
  return getCache()[id] ?? null;
}
