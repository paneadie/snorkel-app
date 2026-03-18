import { ratingConfig } from '@/lib/utils';
import type { ConditionRating } from '@/lib/types';

interface Props {
  rating: ConditionRating;
  size?: 'sm' | 'md';
}

export default function ConditionsBadge({ rating, size = 'md' }: Props) {
  const { label, colour, bg } = ratingConfig[rating];
  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm';
  return (
    <span className={`inline-block rounded-full font-semibold ${sizeClass} ${colour} ${bg}`}>
      {label}
    </span>
  );
}
