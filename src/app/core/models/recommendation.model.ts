import { Event } from './event.model';
import { Place } from './place.model';

export interface Recommendation {
  id: number;
  user_id?: number;
  recommendable_id?: number;
  recommendable_type?: string;
  score?: number;
  reason?: string;
  status?: string;
  place?: Place;
  event?: Event;
  created_at?: string;
}