import { createClient } from '@supabase/supabase-js'

const api = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const apiKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!;



export const supabase =
    createClient(api , apiKey)