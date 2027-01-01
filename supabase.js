


import { createClient } from
"https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://ceykbzgnfgumwgjpauyk.supabase.co";

const SUPABASE_KEY = "sb_publishable_7N-ECeC44jdntGH4XYGX4A_UDrVvli2";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
