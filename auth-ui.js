
import {
  createAccount,
  connectAccount,
  disconnectAccount,
  observeAuthentication
} from "./main.js";

const authContainer = document.getElementById("auth-container");

function showMessage(message, type = "info") {
  const element = document.getElementById("auth-message");
  if (!element) return;

  element.textContent = message;
  element.style.color = type === "error" ? "#dc2626" : "#0756c9";
}

function renderAuth() {
  if (!authContainer) return;

  authContainer.innerHTML = `
    <div class="auth-card">
      <h2>Bienvenue sur LPC12_Prono</h2>
      <p>Connecte-toi ou crée ton compte gratuitement.</p>

      <div id="auth-message" role="status"></div>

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

      <button id="logout-button" type="button">
        Se déconnecter
      </button>
    </div>
  `;

  document.getElementById("login-form")
    .addEventListener("submit", async (event) => {
      event.preventDefault();
      try {
        await connectAccount(
          document.getElementById("login-email").value,
          document.getElementById("login-password").value
        );
        showMessage("Connexion réussie !");
      } catch (error) {
        showMessage(error.message, "error");
      }
    });

  document.getElementById("register-form")
    .addEventListener("submit", async (event) => {
      event.preventDefault();
      try {
        await createAccount(
          document.getElementById("register-email").value,
          document.getElementById("register-password").value,
          document.getElementById("register-name").value
        );
        showMessage(
          "Inscription envoyée ! Vérifie ton e-mail si une confirmation est demandée."
        );
      } catch (error) {
        showMessage(error.message, "error");
      }
    });

  document.getElementById("logout-button")
    .addEventListener("click", async () => {
      try {
        await disconnectAccount();
        showMessage("Déconnexion réussie.");
      } catch (error) {
        showMessage(error.message, "error");
      }
    });
}

renderAuth();

observeAuthentication((event, session) => {
  console.log("État de connexion :", event, session);
});
