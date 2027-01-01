
import { supabase } from "./supabase.js";

export async function renderTournaments(container) {
  if (!container) return;

  container.innerHTML = `
    <div style="background:#0c0c10;color:#ffb800;padding:30px">
      Loading tournaments...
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

  container.innerHTML = `
    <style>
      .tournament-page {
        background:#0c0c10;
        color:white;
        min-height:100vh;
        padding:20px;
        font-family:Arial,sans-serif;
      }

      .tournament-page * { box-sizing:border-box; }

      .tournament-heading { margin-bottom:22px; }

      .tournament-heading h1 {
        font-size:25px;
        color:#ffb800;
      }

      .tournament-heading p {
        color:#999;
        font-size:13px;
        margin-top:6px;
      }

      .tournament-filters {
        display:flex;
        gap:8px;
        overflow-x:auto;
        margin-bottom:22px;
        padding-bottom:5px;
        scrollbar-width:none;
      }

      .filter-btn {
        padding:10px 15px;
        border:1px solid #333;
        background:#19191f;
        color:#aaa;
        border-radius:20px;
        cursor:pointer;
        white-space:nowrap;
        font-weight:bold;
        font-size:12px;
      }

      .filter-btn.active {
        background:#ffb800;
        color:#111;
        border-color:#ffb800;
      }

      .tournament-list {
        display:grid;
        grid-template-columns:repeat(2,minmax(0,1fr));
        gap:15px;
      }

      .t-card {
        background:#18181f;
        border:1px solid #303039;
        border-radius:12px;
        overflow:hidden;
      }

      .t-banner {
        padding:22px 15px;
        background:linear-gradient(135deg,#3b2800,#17120a);
      }

      .t-banner small {
        color:#ffb800;
        font-weight:bold;
      }

      .t-banner h3 {
        margin:10px 0 0;
        font-size:19px;
      }

      .t-content { padding:15px; }

      .t-status {
        display:inline-block;
        padding:6px 10px;
        border-radius:5px;
        font-size:10px;
        font-weight:bold;
      }

      .status-upcoming {
        color:#ffb800;
        background:#382900;
      }

      .status-live {
        color:#ff5555;
        background:#3a1515;
        animation:tPulse 1.5s infinite;
      }

      .status-completed {
        color:#55d98a;
        background:#123322;
      }

      .status-cancelled {
        color:#aaa;
        background:#292929;
      }

      @keyframes tPulse {
        50% { opacity:.65; }
      }

      .t-details {
        display:grid;
        grid-template-columns:1fr 1fr;
        gap:12px;
        margin:15px 0;
      }

      .t-detail {
        background:#222229;
        padding:10px;
        border-radius:7px;
      }

      .t-detail small {
        display:block;
        color:#888;
        font-size:10px;
        margin-bottom:5px;
      }

      .t-detail strong {
        font-size:14px;
        color:#ffb800;
      }

      .t-date {
        font-size:12px;
        color:#aaa;
        line-height:1.7;
        margin-top:8px;
      }

      .t-join {
        display:block;
        width:100%;
        padding:12px;
        background:#ffb800;
        color:#111;
        border:0;
        border-radius:6px;
        font-weight:bold;
        cursor:pointer;
        margin-top:13px;
      }

      .t-join:disabled {
        opacity:.5;
        cursor:not-allowed;
      }

      .t-empty {
        grid-column:1/-1;
        text-align:center;
        padding:40px 15px;
        border:1px dashed #444;
        border-radius:12px;
        color:#aaa;
      }

      .t-message {
        display:none;
        font-size:13px;
        font-weight:bold;
        margin-top:12px;
        padding:10px;
        border-radius:7px;
        line-height:1.5;
      }

      .t-message.success {
        display:block;
        color:#39d98a;
        background:#103322;
        border:1px solid #1b6840;
      }

      .t-message.error {
        display:block;
        color:#ff7777;
        background:#351919;
        border:1px solid #733333;
      }

      @media(max-width:600px) {
        .tournament-page { padding:13px; }
        .tournament-list { grid-template-columns:1fr; }
      }
    </style>

    <section class="tournament-page">

      <div class="tournament-heading">
        <h1>🏆 Tournaments</h1>
        <p>Choose your battlefield and compete to win.</p>
      </div>

      <div class="tournament-filters">

        <button class="filter-btn active" data-filter="all">
          ALL
        </button>

        <button class="filter-btn" data-filter="upcoming">
          UPCOMING
        </button>

        <button class="filter-btn" data-filter="live">
          🔴 LIVE
        </button>

        <button class="filter-btn" data-filter="completed">
          COMPLETED
        </button>

        <button class="filter-btn" data-filter="cancelled">
          CANCELLED
        </button>

        <button class="filter-btn" data-filter="solo">
          SOLO
        </button>

        <button class="filter-btn" data-filter="duo">
          DUO
        </button>

        <button class="filter-btn" data-filter="squad">
          SQUAD
        </button>

      </div>

      <div class="tournament-list" id="tournament-list">
        <div class="t-empty">Loading...</div>
      </div>

    </section>
  `;

  let tournaments = [];
  let currentFilter = "all";
  let renderVersion = 0;

  const joinMessages = new Map();
  const list = container.querySelector("#tournament-list");

  function formatDate(value) {
    if (!value) return "Date not announced";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "Date not announced";
    }

    return date.toLocaleString("en-IN", {
      dateStyle:"medium",
      timeStyle:"short"
    });
  }

  async function getCurrentUser() {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      console.error(error);
      return null;
    }

    return data?.session?.user || null;
  }

  function showMessage(id, message, type = "error") {
    joinMessages.set(id, { message, type });

    const element = Array.from(
      list.querySelectorAll("[data-message]")
    ).find(el => el.dataset.message === id);

    if (element) {
      element.textContent = message;
      element.className = "t-message " + type;
    }
  }

  async function loadTournaments() {

    const { data, error } = await supabase
      .from("tournaments")
      .select(`
        id,
        title,
        mode,
        map,
        entry_fee,
        prize_pool,
        total_slots,
        start_time,
        status,
        description
      `)
      .in("status", [
        "upcoming",
        "live",
        "completed",
        "cancelled"
      ])
      .order("start_time", { ascending:true });

    if (error) {
      console.error("Tournament load error:", error);

      list.innerHTML = `
        <div class="t-empty">
          <h3>Unable to load tournaments</h3>
          <p>${escapeHTML(error.message)}</p>
        </div>
      `;

      return;
    }

    tournaments = data || [];

    await renderCards(currentFilter);
  }

  function getStatusClass(status) {
    return {
      upcoming:"status-upcoming",
      live:"status-live",
      completed:"status-completed",
      cancelled:"status-cancelled"
    }[status] || "status-upcoming";
  }

  function getStatusLabel(status) {
    return {
      upcoming:"UPCOMING",
      live:"● LIVE",
      completed:"COMPLETED",
      cancelled:"CANCELLED"
    }[status] || status.toUpperCase();
  }

  async function renderCards(filter) {

    currentFilter = filter;
    const thisRender = ++renderVersion;

    let filtered = tournaments.filter(t => {

      const status = String(t.status || "").toLowerCase();
      const mode = String(t.mode || "").toLowerCase();

      if (filter === "all") return true;

      if (["upcoming","live","completed","cancelled"].includes(filter)) {
        return status === filter;
      }

      return mode === filter;
    });

    if (!filtered.length) {
      list.innerHTML = `
        <div class="t-empty">
          <h3>No Tournaments Available</h3>
          <p>Check again later for new battles.</p>
        </div>
      `;
      return;
    }

    list.innerHTML = `
      <div class="t-empty">Loading tournament details...</div>
    `;

    try {

      const user = await getCurrentUser();

      const cards = await Promise.all(filtered.map(async t => {

        const { count, error } = await supabase
          .from("tournament_players")
          .select("*", {
            count:"exact",
            head:true
          })
          .eq("tournament_id", t.id)
          .eq("status", "joined");

        if (error) {
          console.error("Participant count error:", error);
        }

        const joined = count || 0;
        const total = Number(t.total_slots) || 0;
        const available = Math.max(0, total - joined);

        let isJoined = false;

        if (user) {

          const { data: participant, error: participantError } =
            await supabase
              .from("tournament_players")
              .select("id")
              .eq("tournament_id", t.id)
              .eq("user_id", user.id)
              .maybeSingle();

          if (participantError) {
            console.error("Join check error:", participantError);
          }

          isJoined = !!participant;
        }

        const status = String(t.status || "upcoming").toLowerCase();
        const full = available <= 0;
        const fee = Number(t.entry_fee) || 0;

        const canJoin =
          status === "upcoming" &&
          !isJoined &&
          !full;

        const savedMessage = joinMessages.get(t.id);

        let joinText = "JOIN FREE";

        if (isJoined) {
          joinText = "ALREADY JOINED";
        } else if (status === "live") {
          joinText = "MATCH LIVE";
        } else if (status === "completed") {
          joinText = "MATCH COMPLETED";
        } else if (status === "cancelled") {
          joinText = "CANCELLED";
        } else if (full) {
          joinText = "SLOTS FULL";
        } else if (!user) {
          joinText = "LOGIN TO JOIN";
        } else if (fee > 0) {
          joinText = "JOIN • ₹" + fee;
        }

        return `
          <article class="t-card">

            <div class="t-banner">

              <small>
                ${escapeHTML(String(t.mode || "Tournament").toUpperCase())}
              </small>

              <h3>${escapeHTML(t.title || "Tournament")}</h3>

            </div>

            <div class="t-content">

              <span class="t-status ${getStatusClass(status)}">
                ${escapeHTML(getStatusLabel(status))}
              </span>

              <div class="t-details">

                <div class="t-detail">
                  <small>PRIZE POOL</small>
                  <strong>₹${escapeHTML(t.prize_pool ?? 0)}</strong>
                </div>

                <div class="t-detail">
                  <small>ENTRY FEE</small>
                  <strong>${fee === 0 ? "FREE" : "₹" + fee}</strong>
                </div>

                <div class="t-detail">
                  <small>TOTAL SLOTS</small>
                  <strong>${total}</strong>
                </div>

                <div class="t-detail">
                  <small>AVAILABLE</small>
                  <strong>${available}</strong>
                </div>

              </div>

              <p class="t-date">
                Map: ${escapeHTML(t.map || "Not announced")}<br>
                Start: ${escapeHTML(formatDate(t.start_time))}
              </p>

              <p class="t-date">
                ${escapeHTML(t.description || "")}
              </p>

              <button
                class="t-join"
                data-join="${escapeHTML(t.id)}"
                ${canJoin ? "" : "disabled"}
              >
                ${escapeHTML(joinText)}
              </button>

              <div
                class="t-message ${savedMessage?.type || ""}"
                data-message="${escapeHTML(t.id)}"
              >${escapeHTML(savedMessage?.message || "")}</div>

            </div>

          </article>
        `;
      }));

      if (thisRender !== renderVersion) return;

      list.innerHTML = cards.join("");

    } catch (error) {

      console.error("Render error:", error);

      list.innerHTML = `
        <div class="t-empty">
          ${escapeHTML(error.message || "Something went wrong")}
        </div>
      `;
    }
  }

  // FILTER BUTTONS
  container.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

      container.querySelectorAll(".filter-btn").forEach(btn =>
        btn.classList.remove("active")
      );

      button.classList.add("active");

      renderCards(button.dataset.filter);
    });

  });

  // JOIN TOURNAMENT
  list.addEventListener("click", async event => {

    const button = event.target.closest("[data-join]");

    if (!button || button.disabled) return;

    const id = button.dataset.join;

    const tournament = tournaments.find(t => t.id === id);

    if (!tournament) return;

    const fee = Number(tournament.entry_fee) || 0;

    if (tournament.status !== "upcoming") return;

    button.disabled = true;
    button.textContent = "PLEASE WAIT...";

    joinMessages.delete(id);

    try {

      const user = await getCurrentUser();

      if (!user) {
        location.hash = "login";
        return;
      }

      if (!Number.isFinite(fee) || fee < 0) {
        throw new Error("Invalid tournament entry fee.");
      }

      const { data: existing, error: checkError } =
        await supabase
          .from("tournament_players")
          .select("id")
          .eq("tournament_id", id)
          .eq("user_id", user.id)
          .maybeSingle();

      if (checkError) throw checkError;

      if (existing) {
        throw new Error("You already joined this tournament.");
      }

      if (fee > 0) {

        const { data, error } = await supabase.rpc(
          "join_paid_tournament",
          {
            p_tournament_id:id
          }
        );

        if (error) throw error;

        if (!data?.success) {
          throw new Error(
            data?.message || "Tournament joining failed."
          );
        }

        showMessage(
          id,
          "✓ Successfully joined! Entry Fee: ₹" +
          data.entry_fee +
          " | Remaining Balance: ₹" +
          data.remaining_balance,
          "success"
        );

      } else {

        const { error } = await supabase
          .from("tournament_players")
          .insert({
            tournament_id:id,
            user_id:user.id,
            status:"joined"
          });

        if (error) {

          if (error.code === "23505") {
            throw new Error("You have already joined.");
          }

          if (error.code === "42501") {
            throw new Error(
              "Permission denied. Check tournament_players RLS."
            );
          }

          throw error;
        }

        showMessage(
          id,
          "✓ Successfully joined free tournament!",
          "success"
        );
      }

      await loadTournaments();

    } catch (error) {

      console.error("Tournament Join Error:", error);

      showMessage(
        id,
        "✕ " + (error.message || "Joining failed."),
        "error"
      );

      button.disabled = false;

      button.textContent = fee > 0
        ? "JOIN • ₹" + fee
        : "JOIN FREE";
    }

  });

  await loadTournaments();

}
