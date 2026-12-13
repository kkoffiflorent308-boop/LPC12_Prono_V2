
import {
  createAccount,
  connectAccount,
  disconnectAccount,
  observeAuthentication
} from "./main.js";

import { loadProfile, saveProfile, checkPremium } from "./main.js";

const authContainer = document.getElementById("auth-container");

function showMessage(message, error = false) {
  const element = document.getElementById("auth-message");
  if (!element) return;

  element.textContent = message;
  element.style.color = error ? "#dc2626" : "#0756c9";
}

function renderAuth() {
  if (!authContainer) return;

  authContainer.innerHTML = `
    <div class="auth-card">
      <h2>Bienvenue sur LPC12_Prono</h2>
      <p>Connecte-toi ou crée ton compte gratuitement.</p>

      <div id="auth-message" role="status"></div>

      <div id="auth-forms">
        <form id="login-form">
          <h3>Connexion</h3>
          <input id="login-email" type="email"
            placeholder="Adresse e-mail" required>
          <input id="login-password" type="password"
            placeholder="Mot de passe" required>
          <button type="submit">Se connecter</button>
        </form>

        <hr>

        <form id="register-form">
          <h3>Créer un compte</h3>
          <input id="register-name" type="text"
            placeholder="Nom complet" required>
          <input id="register-email" type="email"
            placeholder="Adresse e-mail" required>
          <input id="register-password" type="password"
            placeholder="Mot de passe (6 caractères minimum)"
            minlength="6" required>
          <button type="submit">Créer mon compte</button>
        </form>
      </div>

      <div id="user-profile" hidden>
        <h3>Mon profil</h3>
        <p id="profile-email"></p>
        <p id="profile-status"></p>

        <form id="profile-form">
          <input id="profile-name" type="text"
            placeholder="Nom complet" required>
          <button type="submit">Enregistrer mon profil</button>
        </form>

        <button id="logout-button" type="button">
          Se déconnecter
        </button>
      </div>
    </div>
  `;

  document.getElementById("login-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      await connectAccount(
        document.getElementById("login-email").value,
        document.getElementById("login-password").value
      );
      showMessage("Connexion réussie !");
    } catch (error) {
      showMessage(error.message, true);
    }
  });

  document.getElementById("register-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      await createAccount(
        document.getElementById("register-email").value,
        document.getElementById("register-password").value,
        document.getElementById("register-name").value
      );
      showMessage("Compte créé ! Vérifie ton e-mail si une confirmation est demandée.");
    } catch (error) {
      showMessage(error.message, true);
    }
  });

  document.getElementById("profile-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const name = document.getElementById("profile-name").value.trim();
      await saveProfile(name);
      showMessage("Profil mis à jour !");
    } catch (error) {
      showMessage(error.message, true);
    }
  });

  document.getElementById("logout-button").addEventListener("click", async () => {
    try {
      await disconnectAccount();
      showMessage("Déconnexion réussie.");
    } catch (error) {
      showMessage(error.message, true);
    }
  });
}

async function updateAccount(session) {
  const forms = document.getElementById("auth-forms");
  const profile = document.getElementById("user-profile");

  if (!forms || !profile) return;

  if (!session) {
    forms.hidden = false;
    profile.hidden = true;
    return;
  }

  forms.hidden = true;
  profile.hidden = false;

  document.getElementById("profile-email").textContent =
    "E-mail : " + session.user.email;

  try {
    const userProfile = await loadProfile();
    document.getElementById("profile-name").value =
      userProfile?.display_name || "";

    const premium = await checkPremium();
    document.getElementById("profile-status").textContent =
      premium ? "Statut : Premium ⭐" : "Statut : Gratuit";
  } catch (error) {
    showMessage("Impossible de charger le profil : " + error.message, true);
  }
}

renderAuth();

observeAuthentication((event, session) => {
  updateAccount(session);
});

import { getCurrentSession } from "./auth.js";

getCurrentSession().then(updateAccount).catch((error) => {
  showMessage(error.message, true);
});
        
