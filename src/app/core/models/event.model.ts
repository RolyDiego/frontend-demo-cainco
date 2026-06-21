import { Category } from './category.model';
import { Place } from './place.model';

export interface Event {
  id: number;
  category_id?: number;
  place_id?: number;
  title: string;
  slug?: string;
  description?: string;
  short_description?: string;
  start_date: string;
  end_date?: string;
  start_time?: string;
  end_time?: string;
  location_name?: string;
  address?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  price?: number;
  price_description?: string;
  image_url?: string;
  organizer_name?: string;
  organizer_contact?: string;
  is_featured?: boolean;
  is_active?: boolean;
  category?: Category;
  place?: Place;
  created_at?: string;
  updated_at?: string;
}