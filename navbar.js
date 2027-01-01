
import { supabase } from "./supabase.js";

// WhatsApp Support Number
const WHATSAPP_NUMBER = "916372826205";

const icons = {
  home: `<svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></svg>`,

  trophy: `<svg viewBox="0 0 24 24"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H3v2a4 4 0 0 0 4 4M17 6h4v2a4 4 0 0 1-4 4"/></svg>`,

  game: `<svg viewBox="0 0 24 24"><path d="M6 8h12a4 4 0 0 1 3.8 5l-1 4a2 2 0 0 1-3.3 1L15 15H9l-2.5 3a2 2 0 0 1-3.3-1l-1-4A4 4 0 0 1 6 8zM7 11v4m-2-2h4m7-1h.01M18 14h.01"/></svg>`,

  wallet: `<svg viewBox="0 0 24 24"><path d="M4 6h16a2 2 0 0 1 2 2v11H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14M16 12h6m-4 0h.01"/></svg>`,

  user: `<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`,

  results: `<svg viewBox="0 0 24 24"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H3v2a4 4 0 0 0 4 4M17 6h4v2a4 4 0 0 1-4 4"/></svg>`
};

const navItems = [
  { name: "Home", icon: icons.home, page: "home" },
  { name: "Events", icon: icons.trophy, page: "tournaments" },
  { name: "Matches", icon: icons.game, page: "matches" },
  { name: "Results", icon: icons.results, page: "results" },
  { name: "Wallet", icon: icons.wallet, page: "wallet" },
  { name: "Profile", icon: icons.user, page: "profile" }
];

let authSubscription = null;
let accountRenderId = 0;

// =====================================
// NAVBAR
// =====================================

export function renderNavbar() {

  const navbar = document.getElementById("navbar");

  if (!navbar) return;

  const links = navItems.map(item => `
    <a href="#${item.page}" class="nav-item">
      <span class="nav-icon">${item.icon}</span>
      <span>${item.name}</span>
    </a>
  `).join("");

  navbar.innerHTML = `

    <style>

      * {
        box-sizing:border-box;
      }

      .nav {
        background:#101014;
        color:white;
        padding:0 18px;
        height:65px;
        display:flex;
        justify-content:space-between;
        align-items:center;
        position:sticky;
        top:0;
        z-index:1000;
        border-bottom:1px solid #292929;
        gap:12px;
      }

      .logo {
        color:white;
        font-size:21px;
        font-weight:900;
        text-decoration:none;
        white-space:nowrap;
      }

      .logo span {
        color:#ffb800;
      }

      .nav-links {
        display:flex;
        gap:20px;
      }

      .nav-item {
        color:#999;
        text-decoration:none;
        display:flex;
        align-items:center;
        gap:7px;
        font-size:13px;
        font-weight:600;
        transition:.2s;
      }

      .nav-item.active,
      .nav-item:hover {
        color:#ffb800;
      }

      .nav-icon svg {
        width:19px;
        height:19px;
        fill:none;
        stroke:currentColor;
        stroke-width:1.8;
        stroke-linecap:round;
        stroke-linejoin:round;
      }

      /* ACCOUNT AREA */

      .account {
        display:flex;
        gap:8px;
        align-items:center;
      }

      /* HELP BUTTON */

      .help-btn {
        background:#25D366;
        color:#fff !important;
        padding:10px 13px;
        border-radius:6px;
        text-decoration:none;
        font-size:12px;
        font-weight:bold;
        display:inline-flex;
        align-items:center;
        justify-content:center;
        white-space:nowrap;
        transition:.2s;
      }

      .help-btn:hover {
        background:#1da851;
      }

      /* LOGIN LOGOUT */

      .login-btn {
        background:#ffb800;
        color:#111 !important;
        padding:10px 14px;
        border:0;
        border-radius:6px;
        font-weight:bold;
        text-decoration:none;
        cursor:pointer;
        font-size:12px;
        white-space:nowrap;
      }

      .login-btn:disabled {
        opacity:.6;
        cursor:not-allowed;
      }

      /* BOTTOM NAV */

      .bottom-nav {
        display:none;
      }

      @media(max-width:700px) {

        .nav {
          height:56px;
          padding:0 9px;
          gap:5px;
        }

        .logo {
          font-size:16px;
        }

        .nav-links {
          display:none;
        }

        .account {
          gap:5px;
        }

        .account .nav-item {
          display:none;
        }

        .help-btn {
          padding:8px 9px;
          font-size:11px;
        }

        .login-btn {
          padding:8px 9px;
          font-size:10px;
        }

        .bottom-nav {
          position:fixed;
          bottom:0;
          left:0;
          right:0;
          background:#101014;
          border-top:1px solid #333;
          display:flex;
          justify-content:space-around;
          padding:10px 2px;
          padding-bottom:max(10px,env(safe-area-inset-bottom));
          z-index:1000;
        }

        .bottom-nav .nav-item {
          display:flex;
          flex-direction:column;
          align-items:center;
          gap:4px;
          font-size:10px;
        }

        .bottom-nav .nav-icon svg {
          width:21px;
          height:21px;
        }

        body {
          padding-bottom:75px;
        }
      }

      @media(max-width:360px) {
        .logo {
          font-size:14px;
        }

        .help-btn {
          padding:7px;
          font-size:10px;
        }

        .login-btn {
          padding:7px;
          font-size:9px;
        }
      }

    </style>

    <nav class="nav">

      <a href="#home" class="logo">
        Booyah Masters<span>FF</span>
      </a>

      <div class="nav-links">
        ${links}
      </div>

      <div class="account" id="account-area">
        Loading...
      </div>

    </nav>

    <div class="bottom-nav">
      ${links}
    </div>

  `;

  updateActiveNav();
  updateAccount();

  if (!authSubscription) {

    const { data } = supabase.auth.onAuthStateChange(() => {
      updateAccount();
    });

    authSubscription = data.subscription;
  }
}

// =====================================
// HELP BUTTON HTML
// =====================================

function getHelpButton() {

  return `
    <a
      href="https://wa.me/${WHATSAPP_NUMBER}"
      target="_blank"
      rel="noopener noreferrer"
      class="help-btn">
      💬 Help
    </a>
  `;
}

// =====================================
// ACTIVE NAV
// =====================================

function updateActiveNav() {

  const page = location.hash.slice(1) || "home";

  document.querySelectorAll("#navbar .nav-item")
    .forEach(link => {

      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + page
      );

    });
}

// =====================================
// ACCOUNT / LOGIN / LOGOUT
// =====================================

async function updateAccount() {

  const renderId = ++accountRenderId;

  const area = document.getElementById("account-area");

  if (!area) return;

  const { data: { session }, error } =
    await supabase.auth.getSession();

  if (renderId !== accountRenderId) return;

  const currentArea = document.getElementById("account-area");

  if (!currentArea) return;

  if (error) {

    currentArea.innerHTML = `
      ${getHelpButton()}
      <span style="color:#ff7777;font-size:11px">
        Account unavailable
      </span>
    `;

    return;
  }

  // LOGGED IN

  if (session) {

    currentArea.innerHTML = `

      ${getHelpButton()}

      <a href="#profile" class="nav-item">
        <span class="nav-icon">${icons.user}</span>
        Profile
      </a>

      <button class="login-btn" id="logout-btn">
        Logout
      </button>

    `;

    const logoutBtn = currentArea.querySelector("#logout-btn");

    logoutBtn.onclick = async () => {

      logoutBtn.disabled = true;
      logoutBtn.textContent = "Please wait...";

      const { error } = await supabase.auth.signOut();

      if (error) {

        alert(error.message);

        logoutBtn.disabled = false;
        logoutBtn.textContent = "Logout";

        return;
      }

      location.hash = "#home";

    };

  }

  // LOGGED OUT

  else {

    currentArea.innerHTML = `

      ${getHelpButton()}

      <a href="#login" class="login-btn">
        Login / Register
      </a>

    `;

  }
}

// =====================================
// HASH CHANGE
// =====================================

window.addEventListener("hashchange", updateActiveNav);
