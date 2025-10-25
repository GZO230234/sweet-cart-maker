// src/lib/supabaseClient.ts
import { createClient } from '@supabase/supabase-js'

//Busca la llave en Supabase -> Settings -> API
const supabaseUrl = 'https://hqvsobxkxytfaivrarvk.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhxdnNvYnhreHl0ZmFpdnJhcnZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEzMzkzNTMsImV4cCI6MjA3NjkxNTM1M30.fIpUmfGUPTY9mps_capnUzpaq2smiiwRSC9EfaIHkS4'

export const supabase = createClient (supabaseUrl, supabaseAnonKey)