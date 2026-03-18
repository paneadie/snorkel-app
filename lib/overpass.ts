import type { Spot } from './types';
import { haversineDistance } from './utils';

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';

interface OverpassElement {
  type: string;
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

function inferTypes(tags: Record<string, string>): Spot['types'] {
  const types: Spot['types'] = [];
  if (tags.natural === 'beach' || tags.leisure === 'beach_resort') types.push('beach');
  if (tags.sport === 'diving') types.push('dive');
  if (tags.sport === 'snorkeling' || tags.sport === 'snorkelling') types.push('snorkel');
  if (tags.sport === 'surfing') types.push('surf');
  if (types.length === 0) types.push('beach');
  return types;
}

export async function getNearbyOsmSpots(
  lat: number,
  lng: number,
  radiusM = 50000
): Promise<(Spot & { _distance: number })[]> {
  const query = `[out:json][timeout:20];
(
  node["natural"="beach"](around:${radiusM},${lat},${lng});
  way["natural"="beach"](around:${radiusM},${lat},${lng});
  node["sport"="diving"](around:${radiusM},${lat},${lng});
  node["sport"="snorkeling"](around:${radiusM},${lat},${lng});
  node["sport"="snorkelling"](around:${radiusM},${lat},${lng});
  node["leisure"="beach_resort"](around:${radiusM},${lat},${lng});
  way["leisure"="beach_resort"](around:${radiusM},${lat},${lng});
);
out center;`;

  const res = await fetch(OVERPASS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `data=${encodeURIComponent(query)}`,
    signal: AbortSignal.timeout(25000),
  });

  if (!res.ok) throw new Error(`Overpass API error: ${res.status}`);

  const data = await res.json();

  return (data.elements as OverpassElement[])
    .filter((el) => el.tags?.name && (el.lat != null || el.center != null))
    .map((el) => {
      const spotLat = el.lat ?? el.center!.lat;
      const spotLng = el.lon ?? el.center!.lon;
      return {
        id: `osm-${el.type}-${el.id}`,
        name: el.tags!.name!,
        description: el.tags!.description || el.tags!['description:en'] || '',
        lat: spotLat,
        lng: spotLng,
        region: el.tags!['addr:state'] || el.tags!['addr:region'] || el.tags!['is_in:state'] || '',
        country: el.tags!['addr:country'] || el.tags!['is_in:country'] || '',
        types: inferTypes(el.tags!),
        difficulty: 'beginner' as const,
        _distance: haversineDistance(lat, lng, spotLat, spotLng),
      };
    })
    .sort((a, b) => a._distance - b._distance);
}
