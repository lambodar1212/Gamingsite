
import { supabase } from "./supabase.js";

let resultsRenderId = 0;

export async function renderResults(container) {
  if (!container) {
    console.error("Results container not found");
    return;
  }

  const renderId = ++resultsRenderId;

  const active = () =>
    container.isConnected && renderId === resultsRenderId;

  container.innerHTML = `
    <style>
      .results-page {
        min-height:100vh;
        background:#0c0c10;
        color:white;
        padding:20px 15px 100px;
        font-family:Arial,sans-serif;
        box-sizing:border-box;
      }

      .results-page * {
        box-sizing:border-box;
      }

      .results-header {
        margin-bottom:22px;
      }

      .results-header h2 {
        font-size:23px;
        margin:0 0 8px;
        color:#ffb800;
      }

      .results-header p {
        color:#999;
        font-size:13px;
        margin:0;
      }

      .result-card {
        background:#17171d;
        border:1px solid #333;
        border-radius:14px;
        padding:18px;
        margin-bottom:14px;
      }

      .result-card h3 {
        font-size:16px;
        margin:0 0 15px;
        color:white;
        word-break:break-word;
      }

      .result-player {
        color:#aaa;
        font-size:12px;
        margin-bottom:12px;
        overflow-wrap:anywhere;
      }

      .result-position {
        color:#ffb800;
        font-size:15px;
        font-weight:bold;
      }

      .result-prize {
        color:#39d98a;
        font-size:25px;
        font-weight:bold;
        margin-top:13px;
      }

      .result-date {
        color:#888;
        font-size:11px;
        margin-top:12px;
      }

      .result-empty {
        padding:30px 15px;
        text-align:center;
        color:#999;
        background:#17171d;
        border:1px dashed #444;
        border-radius:12px;
      }

      .result-empty h3 {
        color:white;
        margin:12px 0;
      }

      .result-link {
        color:#ffb800;
        display:inline-block;
        margin-top:15px;
        text-decoration:none;
      }

      .result-loading {
        text-align:center;
        padding:35px;
        color:#ffb800;
      }

      .result-count {
        color:#aaa;
        font-size:12px;
        margin-bottom:15px;
      }

      .results-login-btn {
        margin-top:18px;
        padding:12px 30px;
        background:#ffb800;
        color:#111;
        border:0;
        border-radius:8px;
        font-size:14px;
        font-weight:bold;
        cursor:pointer;
      }

      .results-retry-btn {
        margin-top:15px;
        padding:11px 20px;
        background:#ffb800;
        color:#000;
        border:0;
        border-radius:8px;
        font-weight:bold;
        cursor:pointer;
      }
    </style>

    <div class="results-page">

      <div class="results-header">
        <h2>🏆 Tournament Results</h2>
        <p>All Players Tournament Results</p>
      </div>

      <div id="allResultsList">
        <div class="result-loading">
          Loading results...
        </div>
      </div>

    </div>
  `;

  const list = container.querySelector("#allResultsList");

  if (!list) return;

  try {

    // =====================================
    // AUTH CHECK
    // =====================================

    const {
      data,
      error: authError
    } = await supabase.auth.getSession();

    if (!active()) return;
    if (authError) throw authError;

    const user = data?.session?.user || null;

    // =====================================
    // SIMPLE LOGIN REQUIRED
    // =====================================

    if (!user) {

      list.innerHTML = `
        <div class="result-empty">

          <h3 style="
            color:#ffb800;
            margin:0 0 10px;
            font-size:20px;
          ">
            Login Required
          </h3>

          <p style="
            color:#aaa;
            font-size:13px;
          ">
            Please login to view tournament results.
          </p>

          <button
            id="resultsLoginBtn"
            class="results-login-btn"
            type="button"
          >
            Login Now
          </button>

        </div>
      `;

      list.querySelector("#resultsLoginBtn")
        ?.addEventListener("click", () => {
          location.hash = "#login";
        });

      return;
    }

    // =====================================
    // FETCH ALL RESULTS
    // =====================================

    const {
      data: results,
      error
    } = await supabase
      .from("tournament_results")
      .select(`
        id,
        tournament_id,
        user_id,
        position,
        prize_amount,
        created_at
      `)
      .order("created_at", {
        ascending: false
      });

    if (!active()) return;
    if (error) throw error;

    // =====================================
    // EMPTY RESULTS
    // =====================================

    if (!results || results.length === 0) {

      list.innerHTML = `
        <div class="result-empty">

          <div style="font-size:40px">
            🏆
          </div>

          <h3>No Results Yet</h3>

          <p>
            Tournament results will appear here
            after they are declared.
          </p>

          <a href="#tournaments" class="result-link">
            Explore Tournaments →
          </a>

        </div>
      `;

      return;
    }

    // =====================================
    // FETCH TOURNAMENT TITLES
    // =====================================

    const tournamentIds = [
      ...new Set(
        results
          .map(r => r.tournament_id)
          .filter(Boolean)
      )
    ];

    let tournamentMap = {};

    if (tournamentIds.length > 0) {

      const {
        data: tournaments,
        error: tournamentError
      } = await supabase
        .from("tournaments")
        .select("id, title")
        .in("id", tournamentIds);

      if (!active()) return;
      if (tournamentError) throw tournamentError;

      tournamentMap = Object.fromEntries(
        (tournaments || []).map(t => [
          t.id,
          t.title
        ])
      );
    }

    // =====================================
    // MEDALS
    // =====================================

    const medals = {
      1: "🥇",
      2: "🥈",
      3: "🥉"
    };

    // =====================================
    // DISPLAY RESULTS
    // =====================================

    list.innerHTML = `
      <div class="result-count">
        Total Results: ${results.length}
      </div>

      ${results.map(result => {

        const position =
          Number(result.position) || 0;

        const prize =
          Number(result.prize_amount) || 0;

        const title =
          tournamentMap[result.tournament_id] ||
          "Tournament";

        const playerId = result.user_id
          ? String(result.user_id).slice(0, 8) + "..."
          : "Unknown";

        const date = result.created_at
          ? new Date(result.created_at).toLocaleDateString(
              "en-IN",
              {
                day:"2-digit",
                month:"short",
                year:"numeric"
              }
            )
          : "Date unavailable";

        return `
          <div class="result-card">

            <h3>
              🏆 ${escapeHTML(title)}
            </h3>

            <div class="result-player">
              Player ID:
              ${escapeHTML(playerId)}
            </div>

            <div class="result-position">

              ${medals[position] || "🏅"}

              ${
                position > 0
                  ? position + ordinal(position)
                  : "Position unavailable"
              }

              Position

            </div>

            <div class="result-prize">
              +₹${prize.toLocaleString("en-IN", {
                minimumFractionDigits:0,
                maximumFractionDigits:2
              })}
            </div>

            <div class="result-date">
              Result declared: ${escapeHTML(date)}
            </div>

          </div>
        `;

      }).join("")}
    `;

  } catch (error) {

    console.error("Results loading error:", error);

    if (!active()) return;

    list.innerHTML = `
      <div class="result-empty">

        <div style="font-size:35px">
          ⚠️
        </div>

        <h3>Unable to Load Results</h3>

        <p>
          ${escapeHTML(
            error.message || "Something went wrong."
          )}
        </p>

        <button
          id="retryResults"
          class="results-retry-btn"
          type="button"
        >
          Try Again
        </button>

        <br>

        <a href="#home" class="result-link">
          Go Home
        </a>

      </div>
    `;

    list.querySelector("#retryResults")
      ?.addEventListener("click", () => {
        renderResults(container);
      });
  }
}

// =====================================
// ORDINAL
// =====================================

function ordinal(number) {

  const lastTwo = number % 100;

  if (lastTwo >= 11 && lastTwo <= 13) {
    return "th";
  }

  switch (number % 10) {
    case 1: return "st";
    case 2: return "nd";
    case 3: return "rd";
    default: return "th";
  }
}

// =====================================
// ESCAPE HTML
// =====================================

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}
