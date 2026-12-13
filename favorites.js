
import { supabase } from "./supabase.js";

// Récupérer les favoris
export async function getMyFavorites() {
  const { data, error } = await supabase
    .from("favorites")
    .select("*");

  if (error) throw error;
  return data;
}

// Obtenir l'identifiant de l'utilisateur connecté
async function getUserId() {
  const { data: { user }, error } =
    await supabase.auth.getUser();

  if (error) throw error;
  if (!user) throw new Error("Veuillez vous connecter.");

  return user.id;
}

// Ajouter un match favori
export async function addFavoriteMatch(matchId) {
  const userId = await getUserId();

  const { data, error } = await supabase
    .from("favorites")
    .insert({
      user_id: userId,
      match_id: matchId
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Ajouter une équipe favorite
export async function addFavoriteTeam(teamName) {
  const userId = await getUserId();

  const { data, error } = await supabase
    .from("favorites")
    .insert({
      user_id: userId,
      team_name: teamName
    })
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
