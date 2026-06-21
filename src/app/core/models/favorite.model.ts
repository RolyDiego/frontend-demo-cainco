import { Event } from './event.model';
import { Place } from './place.model';

export type FavoriteType = 'place' | 'event';

export interface Favorite {
  id: number;
  user_id?: number;
  favoritable_id: number;
  favoritable_type: FavoriteType | string;
  notes?: string;
  is_pinned?: boolean;
  place?: Place;
  event?: Event;
  created_at?: string;
  updated_at?: string;
}

export interface FavoriteRequest {
  favoritable_id: number;
  favoritable_type: FavoriteType;
  notes?: string;
}