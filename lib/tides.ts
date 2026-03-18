import type { TideData } from './types';

export async function getTides(lat: number, lng: number): Promise<TideData> {
  const key = process.env.NEXT_PUBLIC_WORLDTIDES_API_KEY;
  if (!key) return { extremes: [] };

  const res = await fetch(
    `https://www.worldtides.info/api/v3?extremes&lat=${lat}&lon=${lng}&key=${key}&days=1`
  );

  if (!res.ok) return { extremes: [] };

  const data = await res.json();
  return {
    extremes: (data.extremes || []).map((e: { dt: number; date: string; height: number; type: string }) => ({
      dt: e.dt,
      date: e.date,
      height: parseFloat(e.height.toFixed(2)),
      type: e.type as 'High' | 'Low',
    })),
  };
}
