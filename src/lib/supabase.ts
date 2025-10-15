import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type UserType = 'parent' | 'babysitter' | 'admin';

export interface Profile {
  id: string;
  user_type: UserType;
  full_name: string;
  email: string;
  phone?: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface ParentProfile {
  id: string;
  profile_id: string;
  location?: string;
  bio?: string;
  created_at: string;
}

export interface BabysitterProfile {
  id: string;
  profile_id: string;
  experience_years: number;
  bio?: string;
  certifications: string[];
  hourly_rate?: number;
  availability: Record<string, any>;
  location?: string;
  created_at: string;
}

export interface Child {
  id: string;
  parent_id: string;
  name: string;
  age: number;
  allergies?: string;
  notes?: string;
  photo_url?: string;
  created_at: string;
}

export interface Listing {
  id: string;
  creator_id: string;
  creator_type: 'parent' | 'babysitter';
  title: string;
  description: string;
  location: string;
  date: string;
  start_time: string;
  end_time: string;
  rate?: number;
  status: 'active' | 'closed' | 'completed';
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  sender_id: string;
  recipient_id: string;
  content: string;
  read: boolean;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  related_id?: string;
  created_at: string;
}

export interface Review {
  id: string;
  reviewer_id: string;
  reviewee_id: string;
  listing_id?: string;
  rating: number;
  comment?: string;
  created_at: string;
}
