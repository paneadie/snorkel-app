'use client';

import { useEffect, useState, useCallback } from 'react';
import type { Spot, Conditions, ConditionRating } from '@/lib/types';
import { getAllSpots } from '@/lib/supabase';
import { getNearbyOsmSpots } from '@/lib/overpass';
import { getConditions } from '@/lib/weather';
import { rateConditions } from '@/lib/utils';
import { getFavourites, toggleFavourite } from '@/lib/favourites';
import { cacheSpot } from '@/lib/spotCache';
import SpotCard from '@/components/SpotCard';

type SpotWithRating = Spot & { _distance?: number; rating?: ConditionRating };

export default function HomePage() {
  const [spots, setSpots] = useState<SpotWithRating[]>([]);
  const [favouriteIds, setFavouriteIds] = useState<string[]>([]);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [waitingForLocation, setWaitingForLocation] = useState(true);
  const [browseAll, setBrowseAll] = useState(false);

  const loadConditions = useCallback(async (spotsData: SpotWithRating[]) => {
    const updated = await Promise.all(
      spotsData.map(async (spot) => {
        try {
          const conditions: Conditions = await getConditions(spot.lat, spot.lng);
          return { ...spot, rating: rateConditions(conditions) };
        } catch {
          return spot;
        }
      })
    );
    setSpots(updated);
  }, []);

  const handleBrowseAll = useCallback(async () => {
    setBrowseAll(true);
    setLocationError(null);
    setLoading(true);
    try {
      const all = await getAllSpots() as SpotWithRating[];
      all.forEach(cacheSpot);
      setSpots(all);
      setLoading(false);
      loadConditions(all);
    } catch (err) {
      console.error(err);
      setLocationError('Could not load spots. Check your Supabase configuration.');
      setLoading(false);
    }
  }, [loadConditions]);

  useEffect(() => {
    setFavouriteIds(getFavourites().map((s) => s.id));

    if (!navigator.geolocation) {
      setWaitingForLocation(false);
      setLocationError('Geolocation is not supported by your browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setWaitingForLocation(false);
        try {
          const nearby = await getNearbyOsmSpots(pos.coords.latitude, pos.coords.longitude);
          nearby.forEach(cacheSpot);
          setSpots(nearby);
          setLoading(false);
          loadConditions(nearby);
        } catch (err) {
          console.error(err);
          setLocationError('Could not load nearby spots.');
          setLoading(false);
        }
      },
      (err) => {
        setWaitingForLocation(false);
        const msg = err.code === err.PERMISSION_DENIED
          ? 'Location access denied.'
          : 'Could not determine your location.';
        setLocationError(msg);
        setLoading(false);
      },
      { timeout: 15000, maximumAge: 60000 }
    );
  }, [loadConditions]);

  const handleToggleFavourite = (spot: Spot) => {
    toggleFavourite(spot);
    setFavouriteIds(getFavourites().map((s) => s.id));
  };

  return (
    <div className="px-4 py-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-sky-700">🤿 Snorkel</h1>
        <p className="mt-1 text-sm text-slate-500">
          {browseAll ? 'Featured spots worldwide' : 'Spots near you'}
        </p>
      </header>

      {loading && (
        <div className="flex flex-col items-center gap-3 py-16 text-slate-400">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-sky-200 border-t-sky-500" />
          <p className="text-sm">
            {waitingForLocation ? 'Allow location access to find nearby spots…' : 'Searching for spots near you…'}
          </p>
          {waitingForLocation && (
            <p className="text-xs text-slate-300 text-center px-6">
              Check your browser address bar for a location permission prompt.
            </p>
          )}
        </div>
      )}

      {!loading && locationError && (
        <div className="space-y-3">
          <div className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">
            {locationError}
          </div>
          <button
            onClick={handleBrowseAll}
            className="w-full rounded-2xl bg-sky-600 py-3 text-sm font-semibold text-white"
          >
            Browse featured spots instead
          </button>
        </div>
      )}

      {!loading && !locationError && spots.length === 0 && (
        <div className="space-y-3">
          <div className="rounded-2xl bg-sky-50 p-6 text-center text-sm text-sky-700">
            <p className="text-3xl">🏖️</p>
            <p className="mt-2 font-medium">No spots found nearby</p>
            <p className="mt-1 text-sky-500">OpenStreetMap has no tagged beaches within 50km.</p>
          </div>
          <button
            onClick={handleBrowseAll}
            className="w-full rounded-2xl bg-sky-600 py-3 text-sm font-semibold text-white"
          >
            Browse featured spots
          </button>
        </div>
      )}

      <div className="space-y-3">
        {spots.map((spot) => (
          <SpotCard
            key={spot.id}
            spot={spot}
            rating={spot.rating}
            isFavourite={favouriteIds.includes(spot.id)}
            onToggleFavourite={handleToggleFavourite}
          />
        ))}
      </div>
    </div>
  );
}
