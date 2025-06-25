// lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://https://vlxolaarqdsjeaftzyhd.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZseG9sYWFycWRzamVhZnR6eWhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTA4MjE1NjcsImV4cCI6MjA2NjM5NzU2N30.rKeQlGgixgFJuoDgmHK_Q9uRtXAa_pRTxKopNpEI8ls';

export const supabase = createClient(supabaseUrl, supabaseKey);
