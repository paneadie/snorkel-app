import type { Conditions } from './types';

export async function getConditions(lat: number, lng: number): Promise<Conditions> {
  const [marineRes, weatherRes] = await Promise.all([
    fetch(
      `https://marine-api.open-meteo.com/v1/marine?latitude=${lat}&longitude=${lng}&current=wave_height,wave_period,swell_wave_height,swell_wave_direction`
    ),
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=wind_speed_10m,wind_direction_10m,visibility`
    ),
  ]);

  const [marine, weather] = await Promise.all([marineRes.json(), weatherRes.json()]);

  return {
    waveHeight:   marine.current?.wave_height       ?? 0,
    wavePeriod:   marine.current?.wave_period        ?? 0,
    swellHeight:  marine.current?.swell_wave_height  ?? 0,
    windSpeed:    weather.current?.wind_speed_10m    ?? 0,
    windDirection: weather.current?.wind_direction_10m ?? 0,
    visibility:   weather.current?.visibility        ?? 0,
    updatedAt:    new Date().toISOString(),
  };
}
