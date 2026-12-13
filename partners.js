
import { supabase } from "./supabase.js";

// Récupérer les bookmakers actifs
export async function getPartners() {
  const { data, error } = await supabase
    .from("partners")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (error) throw error;
  return data;
}
