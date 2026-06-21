import { Category } from './category.model';

export interface PlaceImage {
  id: number;
  place_id: number;
  image_url: string;
  is_main?: boolean;
}

export interface OpeningHour {
  id?: number;
  place_id?: number;
  day_of_week: string;
  open_time?: string;
  close_time?: string;
  is_closed?: boolean;
}

export interface Place {
  id: number;
  category_id?: number;
  name: string;
  slug?: string;
  description?: string;
  short_description?: string;
  address?: string;
  city?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
  phone?: string;
  website?: string;
  email?: string;
  price_range?: string;
  rating?: number;
  reviews_count?: number;
  is_featured?: boolean;
  is_active?: boolean;
  main_image?: string;
  category?: Category;
  images?: PlaceImage[];
  opening_hours?: OpeningHour[];
  distance_km?: number;
  created_at?: string;
  updated_at?: string;
}

export interface NearbyPlaceParams {
  latitude: number;
  longitude: number;
  radius_km?: number;
  category_id?: number;
}