import { Place } from './place.model';

export interface RouteStop {
  id?: number;
  route_id?: number;
  place_id?: number;
  order?: number;
  estimated_time_minutes?: number;
  place?: Place;
}

export interface TravelRoute {
  id: number;
  user_id?: number;
  title: string;
  description?: string;
  start_latitude?: number;
  start_longitude?: number;
  total_distance_km?: number;
  estimated_duration_minutes?: number;
  budget_estimate?: number;
  stops?: RouteStop[];
  created_at?: string;
  updated_at?: string;
}

export interface GenerateRouteRequest {
  latitude: number;
  longitude: number;
  radius_km?: number;
  category_ids?: number[];
  budget?: number;
  available_hours?: number;
  transport_mode?: string;
}