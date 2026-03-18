export interface Spot {
  id: string;
  name: string;
  description: string;
  lat: number;
  lng: number;
  region: string;
  country: string;
  types: ('beach' | 'snorkel' | 'dive' | 'surf')[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  image_url?: string;
}

export interface Conditions {
  waveHeight: number;     // metres
  wavePeriod: number;     // seconds
  swellHeight: number;    // metres
  windSpeed: number;      // km/h
  windDirection: number;  // degrees
  visibility: number;     // metres
  updatedAt: string;
}

export interface TideExtreme {
  dt: number;
  date: string;
  height: number; // metres
  type: 'High' | 'Low';
}

export interface TideData {
  extremes: TideExtreme[];
}

export type ConditionRating = 'great' | 'good' | 'fair' | 'poor';
