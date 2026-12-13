
import { supabase } from "./supabase.js";

// Récupérer les pronostics disponibles
export async function getPredictions() {
  const { data, error } = await supabase
    .from("predictions")
    .select(`
      id,
      title,
      analysis,
      prediction_type,
      selection,
      odds,
      is_premium,
      status,
      created_at,
      matches (
        home_team,
        away_team,
        league,
        match_date,
        status,
        home_score,
        away_score
      )
    `)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

// Récupérer uniquement les pronostics gratuits
export async function getFreePredictions() {
  const { data, error } = await supabase
    .from("predictions")
    .select("*")
    .eq("is_premium", false)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

// Récupérer les pronostics Premium
export async function getPremiumPredictions() {
  const { data, error } = await supabase
    .from("predictions")
    .select("*")
    .eq("is_premium", true)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}
  
