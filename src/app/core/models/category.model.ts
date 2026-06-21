export interface Category {
  id: number;
  name: string;
  slug?: string;
  description?: string;
  icon?: string;
  color?: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}