import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentSession,
  watchAuthChanges
} from "./auth.js";

import { getMyProfile, updateMyProfile } from "./profile.js";
import { getPredictions } from "./predictions.js";
import { hasPremiumAccess, getMySubscriptions } from "./subscriptions.js";
import { getMyFavorites } from "./favorites.js";
import {
  getMyNotifications,
  countUnreadNotifications
} from "./notifications.js";
import { getMyPayments } from "./payments.js";
import { getPredictionStatistics } from "./statistics.js";
import { getPartners } from "./partners.js";

// Vérifier la connexion Supabase
export async function initializeApp() {
  try {
    const session = await getCurrentSession();

    if (session) {
      console.log("Utilisateur connecté :", session.user.email);
    } else {
      console.log("Aucun utilisateur connecté.");
    }

    const partners = await getPartners();
    console.log("Partenaires chargés :", partners.length);

    return session;
  } catch (error) {
    console.error("Erreur d'initialisation :", error.message);
    return null;
  }
}

// Inscription
export async function createAccount(email, password, displayName) {
  return await registerUser(email, password, displayName);
}

// Connexion
export async function connectAccount(email, password) {
  return await loginUser(email, password);
}

// Déconnexion
export async function disconnectAccount() {
  return await logoutUser();
}

// Charger le profil
export async function loadProfile() {
  return await getMyProfile();
}

// Modifier le profil
export async function saveProfile(displayName) {
  return await updateMyProfile(displayName);
}

// Charger les pronostics
export async function loadPredictions() {
  return await getPredictions();
}

// Vérifier l'accès Premium
export async function checkPremium() {
  return await hasPremiumAccess();
}

// Charger les abonnements
export async function loadSubscriptions() {
  return await getMySubscriptions();
}

// Charger les favoris
export async function loadFavorites() {
  return await getMyFavorites();
}

// Charger les notifications
export async function loadNotifications() {
  return await getMyNotifications();
}

// Compter les notifications non lues
export async function loadUnreadCount() {
  return await countUnreadNotifications();
}

// Charger les paiements
export async function loadPayments() {
  return await getMyPayments();
}

// Charger les statistiques
export async function loadStatistics() {
  return await getPredictionStatistics();
}

// Surveiller les changements de connexion
export function observeAuthentication(callback) {
  return watchAuthChanges(callback);
}

// Démarrer l'application
initializeApp();
