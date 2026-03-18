import type { Conditions, TideData, ConditionRating } from '@/lib/types';
import {
  rateConditions, rateWaves, rateWind, rateVisibility, rateSwell, ratePeriod,
  windDirectionLabel, formatTideTime,
} from '@/lib/utils';
import SnorkelRating from './SnorkelRating';

interface Props {
  conditions: Conditions;
  tides: TideData;
}

function Stat({
  icon, label, value, rating,
}: {
  icon: string;
  label: string;
  value: string;
  rating: ConditionRating;
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-sky-50 p-3 text-center">
      <span className="text-2xl">{icon}</span>
      <span className="mt-1 text-lg font-semibold text-sky-900">{value}</span>
      <span className="mb-1.5 text-xs text-sky-600">{label}</span>
      <SnorkelRating rating={rating} size="sm" />
    </div>
  );
}

export default function ConditionsDisplay({ conditions, tides }: Props) {
  const overall = rateConditions(conditions);
  const visKm = (conditions.visibility / 1000).toFixed(1);
  const windDir = windDirectionLabel(conditions.windDirection);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="font-semibold text-slate-700">Overall</span>
        <SnorkelRating rating={overall} showLabel size="md" />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Stat
          icon="🌊" label="Waves" value={`${conditions.waveHeight.toFixed(1)}m`}
          rating={rateWaves(conditions.waveHeight)}
        />
        <Stat
          icon="💨" label={`Wind ${windDir}`} value={`${conditions.windSpeed.toFixed(0)} km/h`}
          rating={rateWind(conditions.windSpeed)}
        />
        <Stat
          icon="👁️" label="Visibility" value={`${visKm}km`}
          rating={rateVisibility(conditions.visibility)}
        />
        <Stat
          icon="🌀" label="Swell" value={`${conditions.swellHeight.toFixed(1)}m`}
          rating={rateSwell(conditions.swellHeight)}
        />
        <Stat
          icon="⏱️" label="Period" value={`${conditions.wavePeriod.toFixed(0)}s`}
          rating={ratePeriod(conditions.wavePeriod)}
        />
        <Stat
          icon="🕐" label="Updated"
          value={new Date(conditions.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          rating={overall}
        />
      </div>

      {tides.extremes.length > 0 && (
        <div>
          <h3 className="mb-2 font-semibold text-slate-700">Tides Today</h3>
          <div className="flex flex-wrap gap-2">
            {tides.extremes.map((e) => (
              <div
                key={e.dt}
                className="flex items-center gap-1.5 rounded-xl bg-blue-50 px-3 py-2 text-sm"
              >
                <span>{e.type === 'High' ? '⬆️' : '⬇️'}</span>
                <span className="font-medium text-blue-800">{e.type}</span>
                <span className="text-blue-600">{formatTideTime(e.dt)}</span>
                <span className="text-blue-400">{e.height.toFixed(1)}m</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
