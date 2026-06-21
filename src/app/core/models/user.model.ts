export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  display_name?: string;
  avatar_url?: string;
  is_premium?: boolean;
  subscription_tier?: string;
  created_at?: string;
  updated_at?: string;
}

export interface UserProfile {
  id?: number;
  user_id?: number;
  bio?: string;
  travel_style?: string;
  activity_level?: string;
  accessibility_needs?: string;
  profile_visibility?: string;
  created_at?: string;
  updated_at?: string;
}

export interface UserPreference {
  id?: number;
  user_id?: number;
  preference_type?: string;
  preference_key?: string;
  preference_value?: string;
  weight?: number;
  importance?: string;
  source?: string;
  confidence?: number;
  is_active?: boolean;
  expires_at?: string;
}