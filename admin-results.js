
import { supabase } from "./supabase.js";

export async function renderAdminResults(container) {
  container.innerHTML = `
    <style>
      .ar-page {
        min-height:100vh;background:#0c0c10;color:white;
        padding:20px;font-family:Arial,sans-serif;
      }
      .ar-box {
        max-width:650px;margin:auto;background:#17171d;
        border:1px solid #333;border-radius:13px;padding:20px;
      }
      .ar-page h2 { color:#ffb800;margin-bottom:18px; }
      .ar-page label {
        display:block;color:#aaa;font-size:13px;margin:15px 0 7px;
      }
      .ar-page input,.ar-page select {
        width:100%;padding:13px;background:#0c0c10;
        border:1px solid #444;border-radius:7px;color:white;
        outline:none;
      }
      .ar-page button {
        width:100%;padding:14px;margin-top:20px;
        background:#ffb800;color:#111;border:0;
        border-radius:7px;font-weight:bold;cursor:pointer;
      }
      .ar-message { margin-top:15px;font-size:13px;line-height:1.6; }
      .ar-help { color:#999;font-size:12px;line-height:1.6;margin-top:10px; }
    </style>

    <div class="ar-page">
      <div class="ar-box">
        <h2>🏆 Declare Tournament Winner</h2>

        <label>Tournament</label>
        <select id="arTournament">
          <option value="">Loading tournaments...</option>
        </select>

        <label>Winner User ID</label>
        <input id="arUserId" placeholder="Paste player's Supabase User ID">

        <p class="ar-help">
          Player ka User ID uske Profile page par Account UUID ke roop mein mil sakta hai.
          Sirf us player ko select karo jisne tournament join kiya tha.
        </p>

        <label>Position</label>
        <select id="arPosition">
          <option value="1">1st Winner</option>
          <option value="2">2nd Winner</option>
          <option value="3">3rd Winner</option>
        </select>

        <label>Prize Amount (₹)</label>
        <input id="arPrize" type="number" min="1" step="0.01" placeholder="Example: 500">

        <button id="arSubmit">DECLARE WINNER & CREDIT PRIZE</button>
        <div class="ar-message" id="arMessage"></div>
      </div>
    </div>
  `;

  const tournamentSelect = container.querySelector("#arTournament");
  const button = container.querySelector("#arSubmit");
  const message = container.querySelector("#arMessage");

  const { data: tournaments, error } = await supabase
    .from("tournaments")
    .select("id,title")
    .order("start_time", { ascending: false });

  if (error) {
    tournamentSelect.innerHTML = `<option value="">Could not load tournaments</option>`;
    message.textContent = error.message;
    return;
  }

  if (!tournaments?.length) {
    tournamentSelect.innerHTML = `<option value="">No tournaments found</option>`;
    return;
  }

  tournamentSelect.innerHTML =
    `<option value="">Select Tournament</option>` +
    tournaments.map(t => `
      <option value="${t.id}">${escapeHTML(t.title)}</option>
    `).join("");

  button.addEventListener("click", async () => {
    const tournamentId = tournamentSelect.value;
    const userId = container.querySelector("#arUserId").value.trim();
    const position = Number(container.querySelector("#arPosition").value);
    const prize = Number(container.querySelector("#arPrize").value);

    if (!tournamentId || !userId || !prize || prize <= 0) {
      message.style.color = "#ff7777";
      message.textContent = "Please fill all fields correctly.";
      return;
    }

    button.disabled = true;
    button.textContent = "Processing...";
    message.textContent = "";

    try {
      const { data, error } = await supabase.rpc(
        "publish_tournament_result",
        {
          p_tournament_id: tournamentId,
          p_user_id: userId,
          p_position: position,
          p_prize_amount: prize
        }
      );

      if (error) throw error;
      if (!data?.success) throw new Error("Result could not be published.");

      message.style.color = "#39d98a";
      message.textContent =
        `Winner declared! ₹${Number(data.prize).toLocaleString("en-IN")} credited. New balance: ₹${Number(data.new_balance).toLocaleString("en-IN")}.`;

      container.querySelector("#arUserId").value = "";
      container.querySelector("#arPrize").value = "";

    } catch (err) {
      message.style.color = "#ff7777";
      message.textContent = err.message || "Something went wrong.";
    } finally {
      button.disabled = false;
      button.textContent = "DECLARE WINNER & CREDIT PRIZE";
    }
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[char]);
}


