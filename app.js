
import { supabase } from "./supabase.js";

import { renderNavbar } from "./navbar.js";
import { renderAuthPage } from "./auth.js";
import { renderHome } from "./home.js";
import { renderProfile } from "./profile.js";
import { renderTournaments } from "./tournaments.js";
import { renderMatches } from "./matches.js";
import { renderWallet } from "./wallet.js";
import { renderResults } from "./results.js";
import { renderAdminResults } from "./admin-results.js";

const app = document.getElementById("app");

let renderId = 0;
let authSubscription = null;

if (!app) {
  throw new Error('HTML element "#app" not found. Check index.html.');
}

function showError(error) {
  console.error("Page loading error:", error);

  const message = String(
    error?.message || "Unable to load page."
  );

  app.innerHTML = `
    <div style="
      background:#0c0c10;
      color:white;
      min-height:70vh;
      padding:30px 16px;
      text-align:center;
      font-family:Arial,sans-serif;
    ">
      <h2 style="color:#ff5555;">Something Went Wrong</h2>
      <p style="color:#ddd;overflow-wrap:anywhere;">
        ${escapeHTML(message)}
      </p>
      <a href="#home" style="color:#ffb800;">
        Go Home
      </a>
    </div>
  `;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

async function renderApp() {
  const currentRender = ++renderId;

  const page = location.hash.slice(1) || "home";

  try {
    renderNavbar();

    if (currentRender !== renderId) return;

    app.innerHTML = `
      <div style="
        background:#0c0c10;
        color:#ffb800;
        min-height:70vh;
        display:flex;
        justify-content:center;
        align-items:center;
        font-family:Arial,sans-serif;
      ">
        Loading...
      </div>
    `;

    const pages = {
      home: () => renderHome(app),
      login: () => renderAuthPage(app),
      register: () => renderAuthPage(app),
      profile: () => renderProfile(app),
      tournaments: () => renderTournaments(app),
      matches: () => renderMatches(app),
      wallet: () => renderWallet(app),
      results: () => renderResults(app),
      "admin-results": () => renderAdminResults(app)
    };

    if (pages[page]) {
      await pages[page]();
    } else if (page === "admin") {
      app.innerHTML = `
        <div style="
          background:#0c0c10;
          color:white;
          min-height:70vh;
          padding:30px;
          text-align:center;
        ">
          <h2>Admin Panel</h2>
          <p>Admin panel is not connected yet.</p>
        </div>
      `;
    } else {
      app.innerHTML = `
        <div style="
          background:#0b0b0f;
          color:white;
          min-height:70vh;
          padding:30px 16px 90px;
          font-family:Arial,sans-serif;
        ">
          <h2>404 - Page Not Found</h2>
          <a href="#home" style="color:#ffbd00;">
            Go Home
          </a>
        </div>
      `;
    }

    // Ignore old page completion
    if (currentRender !== renderId) return;

  } catch (error) {
    if (currentRender !== renderId) return;
    showError(error);
  }
}

// NAVIGATION
window.addEventListener("hashchange", renderApp);

// AUTH STATE CHANGE
const { data } = supabase.auth.onAuthStateChange(
  (event, session) => {
    renderNavbar();

    if (
      location.hash === "#profile" ||
      location.hash === "#wallet" ||
      location.hash === "#results" ||
      location.hash === "#admin-results"
    ) {
      setTimeout(() => {
        renderApp();
      }, 0);
    }
  }
);

authSubscription = data?.subscription;

// INITIAL LOAD
renderApp();
