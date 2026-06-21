import { User } from './user.model';

export interface Review {
  id: number;
  user_id?: number;
  place_id?: number;
  rating: number;
  title?: string;
  comment?: string;
  is_approved?: boolean;
  helpful_count?: number;
  user?: User;
  created_at?: string;
  updated_at?: string;
}

export interface ReviewRequest {
  place_id: number;
  rating: number;
  title?: string;
  comment?: string;
}