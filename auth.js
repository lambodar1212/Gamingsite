
import { supabase } from "./supabase.js";

export function renderAuthPage(container) {
  let mode = "login";

  function render() {
    container.innerHTML = `
      <style>
        .auth-wrap {
          max-width:400px;
          margin:35px auto;
          padding:22px;
          background:#15151b;
          color:white;
          border:1px solid #292929;
          border-radius:14px;
        }

        .auth-wrap h2 {
          text-align:center;
          color:#ffb800;
          margin-bottom:8px;
        }

        .auth-sub {
          text-align:center;
          color:#999;
          font-size:13px;
          margin-bottom:25px;
        }

        .auth-wrap label {
          display:block;
          margin:14px 0 7px;
          font-size:13px;
        }

        .auth-wrap input {
          width:100%;
          box-sizing:border-box;
          padding:13px;
          background:#222229;
          border:1px solid #38383f;
          border-radius:7px;
          color:white;
          outline:none;
        }

        .auth-wrap input:focus {
          border-color:#ffb800;
        }

        .auth-submit {
          width:100%;
          padding:13px;
          margin-top:22px;
          background:#ffb800;
          color:#111;
          border:0;
          border-radius:7px;
          font-weight:bold;
          cursor:pointer;
        }

        .auth-switch {
          text-align:center;
          margin-top:20px;
          font-size:13px;
          color:#aaa;
        }

        .auth-switch button {
          background:none;
          border:0;
          color:#ffb800;
          cursor:pointer;
          font-weight:bold;
        }

        .auth-message {
          font-size:13px;
          margin-top:15px;
          text-align:center;
          overflow-wrap:anywhere;
        }
      </style>

      <section class="auth-wrap">
        <h2>🔥 LAMBIX FF</h2>
        <p class="auth-sub">
          ${mode === "login"
            ? "Welcome back, Player!"
            : "Create your player account"}
        </p>

        <form id="auth-form">
          ${mode === "register" ? `
            <label>Player Name</label>
            <input
              id="auth-name"
              type="text"
              placeholder="Enter your name"
              maxlength="40"
              required
            >
          ` : ""}

          <label>Email Address</label>
          <input
            id="auth-email"
            type="email"
            placeholder="Enter email"
            autocomplete="email"
            required
          >

          <label>Password</label>
          <input
            id="auth-password"
            type="password"
            placeholder="Minimum 6 characters"
            minlength="6"
            autocomplete="${mode === "login"
              ? "current-password"
              : "new-password"}"
            required
          >

          <button class="auth-submit" id="auth-submit">
            ${mode === "login" ? "LOGIN" : "CREATE ACCOUNT"}
          </button>
        </form>

        <div class="auth-message" id="auth-message"></div>

        <div class="auth-switch">
          ${mode === "login"
            ? `New Player? <button id="auth-toggle">Register</button>`
            : `Already registered? <button id="auth-toggle">Login</button>`
          }
        </div>
      </section>
    `;

    document.getElementById("auth-toggle").onclick = () => {
      mode = mode === "login" ? "register" : "login";
      render();
    };

    document.getElementById("auth-form").onsubmit =
      async (event) => {
        event.preventDefault();

        const email = document
          .getElementById("auth-email").value.trim();

        const password = document
          .getElementById("auth-password").value;

        const message = document.getElementById("auth-message");
        const submit = document.getElementById("auth-submit");

        message.style.color = "#ffb800";
        message.textContent = "Please wait...";
        submit.disabled = true;

        try {
          if (mode === "register") {
            const name = document
              .getElementById("auth-name").value.trim();

            if (!name) throw new Error("Enter player name.");

            const { data, error } =
              await supabase.auth.signUp({
                email,
                password,
                options: {
                  data: {
                    username: name
                  }
                }
              });

            if (error) throw error;

            if (data.session) {
              location.hash = "#profile";
            } else {
              message.style.color = "#43d17b";
              message.textContent =
                "Account created! Check your email to confirm registration.";
            }

          } else {
            const { error } =
              await supabase.auth.signInWithPassword({
                email,
                password
              });

            if (error) throw error;

            location.hash = "#profile";
          }

        } catch (error) {
          message.style.color = "#ff5555";
          message.textContent = error.message;
        } finally {
          submit.disabled = false;
        }
      };
  }

  render();
}


