import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://tkqkgdeiqjquspnvwtmz.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRrcWtnZGVpcWpxdXNwbnZ3dG16Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwNTA1NTIsImV4cCI6MjA4NzYyNjU1Mn0.9_a8QmMJATmKenZczn_65UG-ZbUiW8DK3CUjF_IIw6w'

// Do not put any test code here. Just export the client.
export const supabase = createClient(supabaseUrl, supabaseAnonKey)