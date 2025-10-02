import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Athlete = {
  id: string;
  name: string;
  number: number | null;
  team: string;
  created_at: string;
};

export type Delay = {
  id: string;
  athlete_id: string;
  delay_minutes: number;
  date: string;
  reason: string;
  created_at: string;
};

export type DelayWithAthlete = Delay & {
  athletes: Athlete;
};
