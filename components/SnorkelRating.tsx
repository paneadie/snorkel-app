import type { ConditionRating } from '@/lib/types';

const dotCount: Record<ConditionRating, number> = {
  great: 3,
  good:  2,
  fair:  1,
  poor:  0,
};

const dotColour: Record<ConditionRating, string> = {
  great: 'bg-emerald-500',
  good:  'bg-sky-500',
  fair:  'bg-amber-400',
  poor:  'bg-red-400',
};

const label: Record<ConditionRating, string> = {
  great: 'Great for snorkelling',
  good:  'Good for snorkelling',
  fair:  'Fair conditions',
  poor:  'Poor conditions',
};

interface Props {
  rating: ConditionRating;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

export default function SnorkelRating({ rating, showLabel = false, size = 'md' }: Props) {
  const filled = dotCount[rating];
  const colour = dotColour[rating];
  const dotClass = size === 'sm' ? 'h-2 w-2' : 'h-3 w-3';

  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`${dotClass} rounded-full ${i < filled ? colour : 'bg-slate-200'}`}
          />
        ))}
      </div>
      {showLabel && (
        <span className="text-sm font-medium text-slate-600">{label[rating]}</span>
      )}
    </div>
  );
}
