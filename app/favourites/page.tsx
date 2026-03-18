'use client';

import { useEffect, useState, useCallback } from 'react';
import type { Spot, Conditions, ConditionRating } from '@/lib/types';
import { getConditions } from '@/lib/weather';
import { rateConditions } from '@/lib/utils';
import { getFavourites, toggleFavourite } from '@/lib/favourites';
import SpotCard from '@/components/SpotCard';

type SpotWithRating = Spot & { rating?: ConditionRating };

export default function FavouritesPage() {
  const [spots, setSpots] = useState<SpotWithRating[]>([]);
  const [favouriteIds, setFavouriteIds] = useState<string[]>([]);

  const loadConditions = useCallback(async (spotsData: Spot[]) => {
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

  useEffect(() => {
    const saved = getFavourites();
    setFavouriteIds(saved.map((s) => s.id));
    setSpots(saved);
    if (saved.length > 0) loadConditions(saved);
  }, [loadConditions]);

  const handleToggleFavourite = (spot: Spot) => {
    toggleFavourite(spot);
    const updated = getFavourites();
    setFavouriteIds(updated.map((s) => s.id));
    setSpots(updated);
  };

  return (
    <div className="px-4 py-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-sky-700">❤️ Favourites</h1>
        <p className="mt-1 text-sm text-slate-500">Your saved spots</p>
      </header>

      {favouriteIds.length === 0 && (
        <div className="rounded-2xl bg-sky-50 p-6 text-center text-sm text-sky-700">
          <p className="text-3xl">🤍</p>
          <p className="mt-2 font-medium">No favourites yet</p>
          <p className="mt-1 text-sky-500">Tap the heart on any spot to save it here.</p>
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
