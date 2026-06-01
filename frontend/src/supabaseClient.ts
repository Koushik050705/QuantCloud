import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'placeholder-key';

// Initialize Supabase client (will work with real credentials when provided in .env)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Log if using placeholder credentials
if (!process.env.REACT_APP_SUPABASE_URL) {
  console.warn(
    'Supabase credentials not configured. Add REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY to .env to enable authentication.'
  );
}
