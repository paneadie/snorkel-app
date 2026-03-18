'use client';

import Link from 'next/link';
import type { Spot, ConditionRating } from '@/lib/types';
import { formatDistance } from '@/lib/utils';
import SnorkelRating from './SnorkelRating';

interface Props {
  spot: Spot & { _distance?: number };
  rating?: ConditionRating;
  isFavourite: boolean;
  onToggleFavourite: (spot: Spot) => void;
}

const typeEmoji: Record<string, string> = {
  beach: '🏖️',
  snorkel: '🤿',
  dive: '🐠',
  surf: '🏄',
};


export default function SpotCard({ spot, rating, isFavourite, onToggleFavourite }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
      <Link href={`/spots/${spot.id}`} className="block p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-semibold text-slate-800">{spot.name}</h3>
            <p className="mt-0.5 text-sm text-slate-400">
              {spot.region}, {spot.country}
              {spot._distance !== undefined && (
                <> · {formatDistance(spot._distance)}</>
              )}
            </p>
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              onToggleFavourite(spot);
            }}
            className="shrink-0 text-xl"
            aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          >
            {isFavourite ? '❤️' : '🤍'}
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {spot.types.map((t) => (
            <span key={t} className="rounded-full bg-sky-50 px-2 py-0.5 text-xs text-sky-700">
              {typeEmoji[t]} {t}
            </span>
          ))}
          {rating && <SnorkelRating rating={rating} size="sm" />}
        </div>
      </Link>
    </div>
  );
}
