'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import type { Spot, Conditions, TideData } from '@/lib/types';
import { getSpotById } from '@/lib/supabase';
import { getConditions } from '@/lib/weather';
import { getTides } from '@/lib/tides';
import { isFavourite, toggleFavourite } from '@/lib/favourites';
import { getCachedSpot } from '@/lib/spotCache';
import ConditionsDisplay from '@/components/ConditionsDisplay';

export default function SpotDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [spot, setSpot] = useState<Spot | null>(null);
  const [conditions, setConditions] = useState<Conditions | null>(null);
  const [tides, setTides] = useState<TideData>({ extremes: [] });
  const [fav, setFav] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        // OSM spots are cached in sessionStorage; Supabase spots fetched by ID
        const cached = getCachedSpot(id);
        const spotData = cached ?? await getSpotById(id);
        setSpot(spotData);
        setFav(isFavourite(id));

        const [conds, tideData] = await Promise.all([
          getConditions(spotData.lat, spotData.lng),
          getTides(spotData.lat, spotData.lng),
        ]);
        setConditions(conds);
        setTides(tideData);
      } catch (err) {
        console.error(err);
        setError('Could not load this spot.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  const handleToggleFav = () => {
    if (spot) toggleFavourite(spot);
    setFav(isFavourite(id));
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-3 py-24 text-slate-400">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-sky-200 border-t-sky-500" />
        <p className="text-sm">Loading conditions…</p>
      </div>
    );
  }

  if (error || !spot) {
    return (
      <div className="px-4 py-6">
        <button onClick={() => router.back()} className="mb-4 text-sm text-sky-600">← Back</button>
        <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700">{error ?? 'Spot not found.'}</div>
      </div>
    );
  }

  const typeEmoji: Record<string, string> = { beach: '🏖️', snorkel: '🤿', dive: '🐠', surf: '🏄' };

  return (
    <div className="px-4 py-6 space-y-6">
      <div className="flex items-start gap-3">
        <button onClick={() => router.back()} className="mt-1 text-sky-600 text-sm shrink-0">← Back</button>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h1 className="text-xl font-bold text-slate-800 leading-tight">{spot.name}</h1>
            <button onClick={handleToggleFav} className="text-2xl shrink-0">
              {fav ? '❤️' : '🤍'}
            </button>
          </div>
          <p className="mt-1 text-sm text-slate-400">{spot.region}, {spot.country}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {spot.types.map((t) => (
              <span key={t} className="rounded-full bg-sky-50 px-2 py-0.5 text-xs text-sky-700">
                {typeEmoji[t]} {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {spot.description && (
        <p className="text-sm text-slate-600 leading-relaxed">{spot.description}</p>
      )}

      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
        <h2 className="mb-4 font-semibold text-slate-700">Current Conditions</h2>
        {conditions ? (
          <ConditionsDisplay conditions={conditions} tides={tides} />
        ) : (
          <p className="text-sm text-slate-400">Conditions unavailable.</p>
        )}
      </div>
    </div>
  );
}
