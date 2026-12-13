
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://ckgsubtjgvianzxyokuk.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_9sXB5MaSw423wyMDG4tf4Q_H9CYLYM8";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
  
