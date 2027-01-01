
import { supabase } from "./supabase.js";

export async function renderHome(container) {

  // Check logged-in user
  const { data: { user } } = await supabase.auth.getUser();

  const joinLink = user ? "#tournaments" : "#login";
  const joinText = user ? "Join Tournament" : "Login & Join";

  container.innerHTML = `
    <style>
      .home {
        background:#0c0c10;
        color:#fff;
        min-height:100vh;
        padding:20px;
        font-family:Arial,sans-serif;
      }

      .home * { box-sizing:border-box; }

      .hero {
        background:linear-gradient(120deg,#201500,#17120a,#111);
        border:1px solid #55400c;
        border-radius:16px;
        padding:35px 25px;
      }

      .hero-tag {
        color:#ffbd20;
        font-size:12px;
        font-weight:bold;
        letter-spacing:2px;
      }

      .hero h1 {
        font-size:clamp(30px,5vw,48px);
        margin:15px 0 10px;
        font-weight:900;
      }

      .hero h1 span { color:#ffb800; }

      .hero p {
        color:#aaa;
        line-height:1.7;
        font-size:14px;
      }

      .hero-actions {
        display:flex;
        gap:12px;
        flex-wrap:wrap;
        margin-top:25px;
      }

      .home-btn {
        display:inline-block;
        padding:13px 20px;
        border-radius:7px;
        text-decoration:none;
        font-weight:bold;
        font-size:13px;
        text-align:center;
      }

      .primary-btn {
        background:#ffb800;
        color:#111;
      }

      .secondary-btn {
        border:1px solid #555;
        color:white;
      }

      .home-section { margin-top:35px; }

      .section-heading {
        display:flex;
        justify-content:space-between;
        align-items:center;
        gap:10px;
        margin-bottom:17px;
      }

      .section-heading h2 {
        font-size:19px;
        margin:0;
      }

      .section-heading a {
        color:#ffb800;
        text-decoration:none;
        font-size:12px;
      }

      /* TWO STAT CARDS */
      .stats-grid {
        display:grid;
        grid-template-columns:repeat(2,minmax(0,1fr));
        gap:12px;
      }

      .stat-card {
        background:#17171d;
        border:1px solid #292930;
        border-radius:11px;
        padding:18px 15px;
      }

      .stat-card span {
        color:#ffb800;
        font-size:22px;
      }

      .stat-card h3 {
        font-size:20px;
        margin:10px 0 5px;
      }

      .stat-card p {
        color:#888;
        font-size:12px;
        margin:0;
      }

      .tournament-grid {
        display:grid;
        grid-template-columns:repeat(2,minmax(0,1fr));
        gap:15px;
      }

      .tournament-card {
        background:#17171d;
        border:1px solid #292930;
        border-radius:12px;
        overflow:hidden;
      }

      .tournament-banner {
        min-height:105px;
        padding:16px;
        display:flex;
        align-items:flex-end;
        background:linear-gradient(135deg,#382300,#17120a);
      }

      .tournament-banner span {
        color:#ffb800;
        font-size:13px;
        font-weight:bold;
      }

      .tournament-info { padding:15px; }

      .tournament-info h3 {
        margin:0 0 10px;
        font-size:15px;
      }

      .tournament-info p {
        color:#999;
        font-size:12px;
        line-height:1.7;
        margin:0;
      }

      .join-btn {
        display:block;
        text-align:center;
        background:#ffb800;
        color:#111;
        padding:11px;
        border-radius:6px;
        text-decoration:none;
        font-size:12px;
        font-weight:bold;
        margin-top:13px;
      }

      .empty-state {
        background:#17171d;
        border:1px dashed #444;
        border-radius:12px;
        padding:30px 15px;
        text-align:center;
        color:#aaa;
      }

      .empty-icon {
        font-size:30px;
        margin-bottom:10px;
      }

      .empty-state h3 {
        color:#fff;
        margin-bottom:8px;
      }

      .empty-state p {
        font-size:13px;
        line-height:1.6;
      }

      .steps-grid {
        display:grid;
        grid-template-columns:repeat(3,1fr);
        gap:12px;
      }

      .step-card {
        padding:18px;
        background:#17171d;
        border:1px solid #292930;
        border-radius:10px;
      }

      .step-card strong {
        color:#ffb800;
        font-size:20px;
      }

      .step-card h3 {
        font-size:14px;
        margin:10px 0;
      }

      .step-card p {
        font-size:12px;
        color:#999;
        line-height:1.6;
      }

      .home-footer {
        margin-top:40px;
        padding:20px 0;
        border-top:1px solid #292930;
        text-align:center;
        color:#777;
        font-size:12px;
        line-height:2;
      }

      @media(max-width:600px) {
        .home { padding:13px; }
        .hero { padding:25px 17px; }

        .stats-grid { gap:10px; }
        .stat-card { padding:16px 12px; }
        .stat-card h3 { font-size:18px; }

        .tournament-grid { grid-template-columns:1fr; }
        .steps-grid { grid-template-columns:1fr; }
        .home-section { margin-top:27px; }
      }
    </style>

    <div class="home">

      <!-- HERO -->
      <section class="hero">

        <div class="hero-tag">
          WELCOME TO BOOYAH ESPORTS
        </div>

        <h1>
          PLAY. <span>WIN.</span><br>
          EARN.
        </h1>

        <p>
          Enter the battlefield, compete with players
          and prove your gaming skills.
        </p>

        <div class="hero-actions">

          <a href="#tournaments"
             class="home-btn primary-btn">
            Explore Tournaments →
          </a>

          <a href="${joinLink}"
             class="home-btn secondary-btn">
            ${joinText}
          </a>

        </div>
      </section>

      <!-- PLATFORM OVERVIEW -->
      <section class="home-section">

        <div class="section-heading">
          <h2>Platform Overview</h2>
        </div>

        <div class="stats-grid">

          <div class="stat-card">
            <span>🏆</span>
            <h3 id="homeTournaments">...</h3>
            <p>Upcoming Events</p>
          </div>

          <div class="stat-card">
            <span>₹</span>
            <h3 id="homePrize">...</h3>
            <p>Prize Pool</p>
          </div>

        </div>
      </section>

      <!-- FEATURED TOURNAMENTS -->
      <section class="home-section">

        <div class="section-heading">
          <h2>🏆 Featured Tournaments</h2>
          <a href="#tournaments">View All →</a>
        </div>

        <div id="homeTournamentList">
          <div class="empty-state">
            Loading tournaments...
          </div>
        </div>

      </section>

      <!-- MATCHES -->
      <section class="home-section">

        <div class="section-heading">
          <h2>🎮 Upcoming Matches</h2>
          <a href="#matches">View All →</a>
        </div>

        <div class="empty-state">

          <div class="empty-icon">🎮</div>

          <h3>Check Match Details</h3>

          <p>
            Join a tournament to participate
            in upcoming matches.
          </p>

          <a href="#matches"
             class="home-btn primary-btn">
            View Matches
          </a>

        </div>
      </section>

      <!-- HOW TO PLAY -->
      <section class="home-section">

        <div class="section-heading">
          <h2>How To Play</h2>
        </div>

        <div class="steps-grid">

          <div class="step-card">
            <strong>01</strong>
            <h3>Create Account</h3>
            <p>Register your player account.</p>
          </div>

          <div class="step-card">
            <strong>02</strong>
            <h3>Join Tournament</h3>
            <p>Select an available tournament.</p>
          </div>

          <div class="step-card">
            <strong>03</strong>
            <h3>Play & Win</h3>
            <p>Compete and check your results.</p>
          </div>

        </div>
      </section>

      <!-- FOOTER -->
      <footer class="home-footer">

        <h3 style="color:#fff">
          BOOYAH
          <span style="color:#ffb800">ESPORTS</span>
        </h3>

        Made with ❤️ for Gamers

        <p>© 2027 BOOYAH ESPORTS. All Rights Reserved.</p>

      </footer>

    </div>
  `;

  await loadHomeData(container);
}

// LOAD HOME DATA
async function loadHomeData(container) {

  const setText = (id, value) => {
    const el = container.querySelector("#" + id);
    if (el) el.textContent = value;
  };

  try {

    // UPCOMING TOURNAMENTS
    const {
      data: tournaments,
      error: tournamentError
    } = await supabase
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
        status
      `)
      .eq("status", "upcoming")
      .order("start_time", {
        ascending:true
      })
      .limit(4);

    if (tournamentError) throw tournamentError;

    setText("homeTournaments", tournaments.length);

    // PRIZE POOL
    const totalPrize = tournaments.reduce(
      (sum, item) =>
        sum + Number(item.prize_pool || 0),
      0
    );

    setText(
      "homePrize",
      "₹" + totalPrize.toLocaleString("en-IN")
    );

    const list = container.querySelector("#homeTournamentList");

    if (!list) return;

    // EMPTY STATE
    if (!tournaments.length) {

      list.innerHTML = `
        <div class="empty-state">

          <div class="empty-icon">🏆</div>

          <h3>No Tournaments Yet</h3>

          <p>
            New tournaments will appear here.
            Stay ready for battle!
          </p>

          <a href="#tournaments"
             class="home-btn primary-btn">
            View Tournaments
          </a>

        </div>
      `;

      return;
    }

    // TOURNAMENT CARDS
    list.innerHTML = `
      <div class="tournament-grid">

        ${tournaments.map(t => `

          <div class="tournament-card">

            <div class="tournament-banner">
              <span>
                ${escapeHTML(t.mode || "FREE FIRE")}
                •
                ${escapeHTML(t.map || "Battle")}
              </span>
            </div>

            <div class="tournament-info">

              <h3>
                ${escapeHTML(t.title || "Tournament")}
              </h3>

              <p>
                Entry:
                ${
                  Number(t.entry_fee) === 0
                    ? "FREE"
                    : "₹" + Number(t.entry_fee).toLocaleString("en-IN")
                }
                <br>

                Prize:
                ₹${Number(t.prize_pool || 0).toLocaleString("en-IN")}
                <br>

                Slots:
                ${Number(t.total_slots || 0)}
                <br>

                Date:
                ${formatDate(t.start_time)}
              </p>

              <a href="#tournaments" class="join-btn">
                VIEW & JOIN →
              </a>

            </div>
          </div>

        `).join("")}

      </div>
    `;

  } catch (error) {

    console.error("Home data error:", error);

    setText("homeTournaments", "--");
    setText("homePrize", "--");

    const list = container.querySelector("#homeTournamentList");

    if (list) {
      list.innerHTML = `
        <div class="empty-state">

          <h3>Unable to Load Data</h3>

          <p>
            Please check your database connection
            and RLS policies.
          </p>

        </div>
      `;
    }
  }
}

// DATE FORMAT
function formatDate(value) {

  if (!value) return "Not announced";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not announced";
  }

  return date.toLocaleString("en-IN", {
    day:"numeric",
    month:"short",
    year:"numeric",
    hour:"2-digit",
    minute:"2-digit"
  });
}

// HTML SECURITY
function escapeHTML(value) {

  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  })[char]);
}
