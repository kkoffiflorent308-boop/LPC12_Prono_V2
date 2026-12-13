
import { supabase } from "./supabase.js";

// Calculer les statistiques des pronostics
export async function getPredictionStatistics() {
  const { data, error } = await supabase
    .from("predictions")
    .select("id, status");

  if (error) throw error;

  const total = data.length;
  const won = data.filter(p => p.status === "won").length;
  const lost = data.filter(p => p.status === "lost").length;
  const pending = data.filter(p => p.status === "pending").length;

  const settled = won + lost;

  const successRate = settled > 0
    ? Number(((won / settled) * 100).toFixed(2))
    : 0;

  return {
    total,
    won,
    lost,
    pending,
    successRate
  };
}
