import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Spot } from './types';
import { haversineDistance } from './utils';

let _client: SupabaseClient | null = null;

function getClient(): SupabaseClient {
  if (!_client) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) throw new Error('Supabase env vars are not set. Copy .env.local.example to .env.local and fill in your credentials.');
    _client = createClient(url, key);
  }
  return _client;
}

export async function getNearbySpots(lat: number, lng: number, radiusKm = 200): Promise<Spot[]> {
  // Bounding box pre-filter (1 degree ≈ 111km)
  const delta = radiusKm / 111;
  const { data, error } = await getClient()
    .from('spots')
    .select('*')
    .gte('lat', lat - delta)
    .lte('lat', lat + delta)
    .gte('lng', lng - delta)
    .lte('lng', lng + delta);

  if (error) throw error;

  return (data as Spot[])
    .map((spot) => ({ ...spot, _distance: haversineDistance(lat, lng, spot.lat, spot.lng) }))
    .filter((s: Spot & { _distance: number }) => s._distance <= radiusKm)
    .sort((a: Spot & { _distance: number }, b: Spot & { _distance: number }) => a._distance - b._distance);
}

export async function getSpotById(id: string): Promise<Spot> {
  const { data, error } = await getClient()
    .from('spots')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data as Spot;
}

export async function getAllSpots(): Promise<Spot[]> {
  const { data, error } = await getClient()
    .from('spots')
    .select('*')
    .order('country')
    .order('name');

  if (error) throw error;
  return data as Spot[];
}

export async function getSpotsByIds(ids: string[]): Promise<Spot[]> {
  if (!ids.length) return [];
  const { data, error } = await getClient()
    .from('spots')
    .select('*')
    .in('id', ids);

  if (error) throw error;
  return data as Spot[];
}
