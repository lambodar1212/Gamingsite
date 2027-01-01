

import { supabase } from "./supabase.js";

export async function renderMatches(container) {
  container.innerHTML = `
    <style>
      .matches-page {
        background: #0b0b0f;
        color: #fff;
        min-height: 100vh;
        padding: 25px 16px 90px;
        font-family: Arial, sans-serif;
      }

      .matches-page h1 {
        color: #ffbd00;
        font-size: 28px;
        margin-bottom: 10px;
      }

      .matches-subtitle {
        color: #aaa;
        margin-bottom: 25px;
      }

      .match-filters {
        display: flex;
        gap: 10px;
        overflow-x: auto;
        margin-bottom: 25px;
        padding-bottom: 5px;
      }

      .match-filter {
        border: 1px solid #333;
        background: #1b1b20;
        color: #aaa;
        padding: 11px 20px;
        border-radius: 30px;
        cursor: pointer;
        white-space: nowrap;
      }

      .match-filter.active {
        background: #ffbd00;
        color: #111;
        border-color: #ffbd00;
      }

      .match-card {
        background: #19191e;
        border: 1px solid #29292f;
        border-radius: 16px;
        overflow: hidden;
        margin-bottom: 20px;
      }

      .match-card-header {
        background: linear-gradient(120deg, #352700, #17130a);
        padding: 20px;
      }

      .match-mode {
        color: #ffbd00;
        font-weight: bold;
        text-transform: uppercase;
        font-size: 13px;
      }

      .match-card-header h2 {
        font-size: 21px;
        margin-top: 10px;
      }

      .match-body {
        padding: 18px;
      }

      .match-status {
        display: inline-block;
        background: #163d2b;
        color: #55df9b;
        padding: 7px 12px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: bold;
        margin-bottom: 18px;
        text-transform: uppercase;
      }

      .match-status.live {
        background: #482020;
        color: #ff7777;
      }

      .match-status.completed {
        background: #292929;
        color: #bbb;
      }

      .match-info-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }

      .match-info {
        background: #242429;
        padding: 14px;
        border-radius: 10px;
        min-width: 0;
      }

      .match-info small {
        color: #888;
        display: block;
        margin-bottom: 8px;
      }

      .match-info strong {
        color: #ffbd00;
        font-size: 17px;
        overflow-wrap: anywhere;
      }

      .match-description {
        color: #aaa;
        line-height: 1.6;
        margin-top: 18px;
      }

      .room-box {
        background: #102b20;
        border: 1px solid #1c6745;
        border-radius: 12px;
        padding: 16px;
        margin-top: 18px;
      }

      .room-box h3 {
        color: #55df9b;
        margin-bottom: 15px;
      }

      .room-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        margin-top: 12px;
      }

      .room-row span {
        color: #bbb;
        font-size: 14px;
      }

      .room-row strong {
        color: #fff;
        overflow-wrap: anywhere;
      }

      .copy-room {
        background: #ffbd00;
        color: #111;
        border: none;
        padding: 7px 11px;
        border-radius: 7px;
        font-weight: bold;
        cursor: pointer;
      }

      .room-wait {
        background: #242429;
        border-radius: 10px;
        padding: 15px;
        color: #aaa;
        margin-top: 18px;
        line-height: 1.5;
      }

      .empty-matches {
        text-align: center;
        padding: 45px 15px;
        background: #19191e;
        border-radius: 15px;
        color: #aaa;
      }

      .empty-matches h3 {
        color: #fff;
        margin-bottom: 10px;
      }

      .match-error {
        background: #421e1e;
        color: #ffaaaa;
        padding: 15px;
        border-radius: 10px;
        line-height: 1.5;
      }

      @media (max-width: 360px) {
        .match-info-grid {
          grid-template-columns: 1fr;
        }
      }
    </style>

    <section class="matches-page">
      <h1>🎮 My Matches</h1>
      <p class="matches-subtitle">
        Your tournaments, match details and room information.
      </p>

      <div class="match-filters">
        <button class="match-filter active" data-filter="all">All</button>
        <button class="match-filter" data-filter="upcoming">Upcoming</button>
        <button class="match-filter" data-filter="live">Live</button>
        <button class="match-filter" data-filter="completed">Completed</button>
      </div>

      <div id="matches-list">
        <div class="empty-matches">Loading your matches...</div>
      </div>
    </section>
  `;

  const list = container.querySelector("#matches-list");
  const filters = container.querySelectorAll(".match-filter");

  let matches = [];
  let activeFilter = "all";

  function getTournamentStatus(tournament) {
    const status = (tournament?.status || "upcoming").toLowerCase();

    if (status === "live" || status === "ongoing") return "live";
    if (status === "completed" || status === "finished") return "completed";
    if (status === "cancelled") return "cancelled";

    return "upcoming";
  }

  function safe(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function formatDate(value) {
    if (!value) return "Not announced";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Not announced";

    return date.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  }

  function renderList() {
    const filtered = matches.filter(match => {
      const status = getTournamentStatus(match.tournaments);
      return activeFilter === "all" || status === activeFilter;
    });

    if (!filtered.length) {
      list.innerHTML = `
        <div class="empty-matches">
          <h3>No matches found</h3>
          <p>You have no ${activeFilter === "all" ? "" : activeFilter} matches yet.</p>
        </div>
      `;
      return;
    }

    list.innerHTML = filtered.map(match => {
      const tournament = match.tournaments || {};
      const status = getTournamentStatus(tournament);

      const room = Array.isArray(tournament.tournament_rooms)
        ? tournament.tournament_rooms[0]
        : tournament.tournament_rooms;

      const roomAvailable = room?.visible === true;

      const statusLabel = {
        upcoming: "Upcoming",
        live: "Live Now",
        completed: "Completed",
        cancelled: "Cancelled"
      }[status] || "Upcoming";

      return `
        <article class="match-card">
          <div class="match-card-header">
            <span class="match-mode">${safe(tournament.mode || "Match")}</span>
            <h2>${safe(tournament.title || "Tournament")}</h2>
          </div>

          <div class="match-body">
            <span class="match-status ${status}">
              ${statusLabel}
            </span>

            <div class="match-info-grid">
              <div class="match-info">
                <small>MAP</small>
                <strong>${safe(tournament.map || "TBA")}</strong>
              </div>

              <div class="match-info">
                <small>ENTRY FEE</small>
                <strong>₹${safe(tournament.entry_fee ?? 0)}</strong>
              </div>

              <div class="match-info">
                <small>PRIZE POOL</small>
                <strong>₹${safe(tournament.prize_pool ?? 0)}</strong>
              </div>

              <div class="match-info">
                <small>START TIME</small>
                <strong>${safe(formatDate(tournament.start_time))}</strong>
              </div>
            </div>

            ${
              status === "cancelled"
                ? `<div class="room-wait">This tournament has been cancelled.</div>`
                : status === "completed"
                  ? `<div class="room-wait">This match is completed. Check the tournament results for winners.</div>`
                  : roomAvailable
                    ? `
                      <div class="room-box">
                        <h3>🔐 Room Details</h3>

                        <div class="room-row">
                          <span>Room ID</span>
                          <strong>${safe(room.room_id || "Not set")}</strong>
                          <button class="copy-room" data-copy="${safe(room.room_id || "")}">Copy</button>
                        </div>

                        <div class="room-row">
                          <span>Password</span>
                          <strong>${safe(room.room_password || "Not set")}</strong>
                          <button class="copy-room" data-copy="${safe(room.room_password || "")}">Copy</button>
                        </div>
                      </div>
                    `
                    : `
                      <div class="room-wait">
                        🔒 Room ID and Password have not been released yet.
                        Please check again before the match.
                      </div>
                    `
            }

            <p class="match-description">
              ${safe(tournament.description || "Good luck! Play fair and enjoy the match.")}
            </p>
          </div>
        </article>
      `;
    }).join("");

    list.querySelectorAll(".copy-room").forEach(button => {
      button.addEventListener("click", async () => {
        const value = button.dataset.copy || "";
        if (!value) return;

        try {
          await navigator.clipboard.writeText(value);
          button.textContent = "Copied!";
          setTimeout(() => button.textContent = "Copy", 1500);
        } catch {
          alert("Copy not supported. Please copy manually.");
        }
      });
    });
  }

  filters.forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;

      filters.forEach(item => item.classList.remove("active"));
      button.classList.add("active");

      renderList();
    });
  });

  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    list.innerHTML = `
      <div class="empty-matches">
        <h3>Please Login First</h3>
        <p>Login to see your joined tournaments.</p>
        <br>
        <button class="match-filter active" id="match-login">Login Now</button>
      </div>
    `;

    list.querySelector("#match-login").addEventListener("click", () => {
      location.hash = "login";
    });

    return;
  }

  const { data, error } = await supabase
    .from("tournament_players")
    .select(`
      id,
      status,
      created_at,
      tournaments (
        id,
        title,
        mode,
        map,
        entry_fee,
        prize_pool,
        start_time,
        status,
        description,
        tournament_rooms (
          room_id,
          room_password,
          visible
        )
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Matches error:", error);

    list.innerHTML = `
      <div class="match-error">
        Could not load matches. Please check your Supabase tables and RLS policies.
        <br><br>
        ${safe(error.message)}
      </div>
    `;
    return;
  }

  matches = (data || []).filter(match => match.tournaments);
  renderList();
}

