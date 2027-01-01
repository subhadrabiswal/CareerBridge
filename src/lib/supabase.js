import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '')






/*
  FILE: Creates and exports the shared Supabase client instance.
  CONTAINS: createClient setup reading VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY from env vars.
  IMPORTS FROM: @supabase/supabase-js.
  USED BY: src/services/api.js.
*/
