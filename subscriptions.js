
import { supabase } from "./supabase.js";

// Vérifier si l'utilisateur possède Premium
export async function hasPremiumAccess() {
  const { data: { user }, error: userError } =
    await supabase.auth.getUser();

  if (userError) throw userError;
  if (!user) return false;

  const { data, error } = await supabase
    .from("subscriptions")
    .select("id")
    .eq("user_id", user.id)
    .eq("status", "active")
    .lte("starts_at", new Date().toISOString())
    .gt("ends_at", new Date().toISOString())
    .limit(1);

  if (error) throw error;

  return data.length > 0;
}

// Récupérer les abonnements de l'utilisateur
export async function getMySubscriptions() {
  const { data: { user }, error: userError } =
    await supabase.auth.getUser();

  if (userError) throw userError;
  if (!user) return [];

  const { data, error } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", user.id)
    .order("starts_at", { ascending: false });

  if (error) throw error;
  return data;
}
