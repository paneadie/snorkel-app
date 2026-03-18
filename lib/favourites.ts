import type { Spot } from './types';

const KEY = 'snorkel_favourites';

function getAll(): Spot[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}

export function getFavourites(): Spot[] {
  return getAll();
}

export function isFavourite(id: string): boolean {
  return getAll().some((s) => s.id === id);
}

export function toggleFavourite(spot: Spot): boolean {
  const spots = getAll();
  const exists = spots.some((s) => s.id === spot.id);
  const updated = exists ? spots.filter((s) => s.id !== spot.id) : [...spots, spot];
  localStorage.setItem(KEY, JSON.stringify(updated));
  return !exists;
}
