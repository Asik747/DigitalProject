import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://zkbynizgfnqyrssnplyi.supabase.co";

const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InprYnluaXpnZm5xeXJzc25wbHlpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ0NjIxNjIsImV4cCI6MjEwMDAzODE2Mn0.RlEvz3z7OBfGdPCjfGO405W7JGIR4siGZwfdDAoIMOY";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);