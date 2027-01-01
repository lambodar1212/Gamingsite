
import { supabase } from "./supabase.js";

export async function renderProfile(container) {
  container.innerHTML = `
    <div class="profile-loading">
      <p>Loading Player Profile...</p>
    </div>
  `;

  const escapeHTML = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const { data: { user }, error } =
    await supabase.auth.getUser();

  // LOGIN REQUIRED
  if (error || !user) {
    container.innerHTML = `
      <style>
        .profile-login-page {
          background:#0c0c10;
          color:white;
          min-height:calc(100vh - 110px);
          padding:60px 18px;
          display:flex;
          justify-content:flex-start;
          align-items:center;
          flex-direction:column;
          text-align:center;
          font-family:Arial,sans-serif;
        }

        .profile-login-box {
          width:100%;
          max-width:420px;
          padding:30px 18px;
          margin:20px auto;
          display:flex;
          flex-direction:column;
          align-items:center;
          gap:14px;
        }

        .profile-login-box h2 {
          margin:0;
          font-size:28px;
          line-height:1.3;
          color:white;
        }

        .profile-login-box p {
          margin:0;
          color:#ccc;
          font-size:16px;
          line-height:1.5;
        }

        .profile-login-btn {
          display:inline-flex;
          align-items:center;
          justify-content:center;
          min-width:170px;
          min-height:48px;
          margin-top:8px;
          padding:13px 25px;
          background:#ffb800;
          color:#111;
          border-radius:9px;
          text-decoration:none;
          font-size:16px;
          font-weight:bold;
          line-height:1.2;
          position:static;
        }

        .profile-login-btn:active {
          transform:scale(.97);
        }
      </style>

      <div class="profile-login-page">
        <div class="profile-login-box">
          <h2>Login Required</h2>

          <p>
            Please login to view your profile.
          </p>

          <a href="#login" class="profile-login-btn">
            Login Now
          </a>
        </div>
      </div>
    `;
    return;
  }

  // USER PROFILE
  const metadata = user.user_metadata || {};

  const username = metadata.username || "";
  const ffUid = metadata.ff_uid || "";
  const ffName = metadata.ff_name || "";

  container.innerHTML = `
    <style>
      .profile-page {
        background:#0c0c10;
        color:white;
        min-height:calc(100vh - 110px);
        padding:20px;
        font-family:Arial,sans-serif;
      }

      .profile-page * {
        box-sizing:border-box;
      }

      .profile-card {
        width:100%;
        max-width:520px;
        margin:20px auto;
        background:#17171d;
        border:1px solid #303039;
        border-radius:15px;
        overflow:hidden;
      }

      .profile-banner {
        background:linear-gradient(120deg,#382500,#151515);
        padding:30px 15px;
        text-align:center;
      }

      .profile-avatar {
        width:85px;
        height:85px;
        border-radius:50%;
        background:#ffb800;
        color:#111;
        display:flex;
        justify-content:center;
        align-items:center;
        margin:auto;
        font-size:35px;
        font-weight:bold;
        border:4px solid #fff2c5;
      }

      .profile-banner h2 {
        margin:12px 0 5px;
      }

      .profile-banner p {
        color:#aaa;
        font-size:12px;
        margin:0;
      }

      .profile-content {
        padding:20px;
      }

      .profile-field {
        margin-bottom:17px;
        text-align:left;
      }

      .profile-field label {
        display:block;
        color:#ffb800;
        font-size:12px;
        margin-bottom:8px;
      }

      .profile-field input {
        width:100%;
        padding:13px;
        background:#222229;
        border:1px solid #393942;
        border-radius:7px;
        color:white;
        outline:none;
        font-size:14px;
      }

      .profile-field input:focus {
        border-color:#ffb800;
      }

      .profile-field input:disabled {
        opacity:.65;
      }

      .profile-save {
        width:100%;
        background:#ffb800;
        color:#111;
        border:0;
        padding:14px;
        border-radius:7px;
        font-weight:bold;
        cursor:pointer;
      }

      .profile-save:disabled {
        opacity:.6;
        cursor:not-allowed;
      }

      .profile-message {
        text-align:center;
        font-size:13px;
        margin-top:15px;
        line-height:1.5;
      }

      .profile-note {
        color:#888;
        font-size:11px;
        line-height:1.6;
        margin-top:18px;
      }

      .profile-loading {
        background:#0c0c10;
        color:#ffb800;
        min-height:60vh;
        display:flex;
        justify-content:center;
        align-items:center;
        font-family:Arial,sans-serif;
      }

      @media(max-width:500px) {
        .profile-page {
          padding:12px;
        }

        .profile-content {
          padding:15px;
        }

        .profile-login-page {
          padding-top:45px;
        }
      }
    </style>

    <div class="profile-page">
      <div class="profile-card">

        <div class="profile-banner">
          <div class="profile-avatar">
            ${escapeHTML(
              (username || user.email || "P")
                .charAt(0).toUpperCase()
            )}
          </div>

          <h2>${escapeHTML(username || "Player")}</h2>
          <p>LAMBIX FF PLAYER</p>
        </div>

        <div class="profile-content">
          <form id="profile-form">

            <div class="profile-field">
              <label>PLAYER NAME</label>
              <input
                id="player-name"
                value="${escapeHTML(username)}"
                placeholder="Enter player name"
                maxlength="40"
                required
              >
            </div>

            <div class="profile-field">
              <label>EMAIL ADDRESS</label>
              <input
                value="${escapeHTML(user.email)}"
                disabled
              >
            </div>

            <div class="profile-field">
              <label>FREE FIRE UID</label>
              <input
                id="ff-uid"
                type="text"
                inputmode="numeric"
                value="${escapeHTML(ffUid)}"
                placeholder="Enter Free Fire UID"
                maxlength="20"
              >
            </div>

            <div class="profile-field">
              <label>FREE FIRE IN-GAME NAME</label>
              <input
                id="ff-name"
                value="${escapeHTML(ffName)}"
                placeholder="Enter game name"
                maxlength="40"
              >
            </div>

            <div class="profile-field">
              <label>ACCOUNT ID</label>
              <input
                value="${escapeHTML(user.id)}"
                disabled
              >
            </div>

            <button class="profile-save" id="save-profile">
              SAVE PROFILE
            </button>

          </form>

          <div class="profile-message" id="profile-message"></div>

          <p class="profile-note">
Please enter your correct player details. Your information will be securely stored in your account and used for tournament registration, match participation, and winner verification. Keep your account credentials safe and never share your password with anyone..
          </p>
        </div>
      </div>
    </div>
  `;

  const form = container.querySelector("#profile-form");
  const message = container.querySelector("#profile-message");
  const saveButton = container.querySelector("#save-profile");

  form.addEventListener("submit", async event => {
    event.preventDefault();

    const name = container.querySelector("#player-name")
      .value.trim();

    const uid = container.querySelector("#ff-uid")
      .value.trim();

    const gameName = container.querySelector("#ff-name")
      .value.trim();

    if (!name) {
      message.style.color = "#ff5555";
      message.textContent = "Player name is required.";
      return;
    }

    if (uid && !/^\d+$/.test(uid)) {
      message.style.color = "#ff5555";
      message.textContent = "Enter a valid numeric Free Fire UID.";
      return;
    }

    saveButton.disabled = true;
    saveButton.textContent = "SAVING...";

    try {
      const { data, error } = await supabase.auth.updateUser({
        data: {
          username: name,
          ff_uid: uid,
          ff_name: gameName
        }
      });

      if (error) throw error;

      message.style.color = "#35d17a";
      message.textContent = "Profile updated successfully!";

      const avatar = container.querySelector(".profile-avatar");
      const heading = container.querySelector(".profile-banner h2");

      avatar.textContent = name.charAt(0).toUpperCase();
      heading.textContent = name;

    } catch (err) {
      message.style.color = "#ff5555";
      message.textContent = err.message || "Profile update failed.";
    } finally {
      saveButton.disabled = false;
      saveButton.textContent = "SAVE PROFILE";
    }
  });
}
