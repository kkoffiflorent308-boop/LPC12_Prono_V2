
import { supabase } from "./supabase.js";

// Créer un compte
export async function registerUser(email, password, displayName) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: displayName
      }
    }
  });

  if (error) throw error;
  return data;
}

// Se connecter
export async function loginUser(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) throw error;
  return data;
}

// Se déconnecter
export async function logoutUser() {
  const { error } = await supabase.auth.signOut();

  if (error) throw error;
}

// Récupérer la session actuelle
export async function getCurrentSession() {
  const { data, error } = await supabase.auth.getSession();

  if (error) throw error;
  return data.session;
}

// Suivre les changements de connexion
export function watchAuthChanges(callback) {
  return supabase.auth.onAuthStateChange((event, session) => {
    callback(event, session);
  });
    }
