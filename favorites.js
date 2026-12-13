
import { supabase } from "./supabase.js";

// Récupérer les favoris
export async function getMyFavorites() {
  const { data, error } = await supabase
    .from("favorites")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

// Ajouter un match favori
export async function addFavoriteMatch(matchId) {
  const { data, error } = await supabase
    .from("favorites")
    .insert({ match_id: matchId })
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Ajouter une équipe favorite
export async function addFavoriteTeam(teamName) {
  const { data, error } = await supabase
    .from("favorites")
    .insert({ team_name: teamName })
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Supprimer un favori
export async function removeFavorite(favoriteId) {
  const { error } = await supabase
    .from("favorites")
    .delete()
    .eq("id", favoriteId);

  if (error) throw error;
}
