import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '', {
  auth: {
    storage: window.sessionStorage,
    persistSession: true,
    autoRefreshToken: true,
  },
})





/*
  FILE: Creates and exports the shared Supabase client configured with sessionStorage auth persistence.
  CONTAINS: createClient setup using window.sessionStorage so login survives page refresh and ends on browser close.
  IMPORTS FROM: @supabase/supabase-js.
  USED BY: src/services/api.js.
*/
