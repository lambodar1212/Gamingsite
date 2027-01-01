
import { supabase } from "./supabase.js";

let walletRenderId = 0;

export async function renderWallet(container) {
  if (!container) {
    console.error("Wallet container not found");
    return;
  }

  const renderId = ++walletRenderId;

  const active = () =>
    container.isConnected && renderId === walletRenderId;

  const el = id => container.querySelector("#" + id);

  const escapeHTML = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const money = value =>
    "₹" + Number(value || 0).toFixed(2);

  // =====================================
  // AUTH CHECK
  // =====================================

  container.innerHTML = `
    <div style="
      background:#0b0b0f;
      color:#ffc83d;
      min-height:70vh;
      display:flex;
      align-items:center;
      justify-content:center;
      font-family:Arial,sans-serif;
    ">
      Checking login...
    </div>
  `;

  try {
    const { data, error } = await supabase.auth.getSession();

    if (!active()) return;
    if (error) throw error;

    const user = data?.session?.user || null;

    // =====================================
    // SIMPLE LOGIN REQUIRED
    // =====================================

    if (!user) {
      container.innerHTML = `
        <div style="
          background:#0b0b0f;
          color:white;
          min-height:70vh;
          display:flex;
          align-items:center;
          justify-content:center;
          text-align:center;
          padding:20px;
          font-family:Arial,sans-serif;
        ">
          <div>
            <h2 style="
              color:#ffc83d;
              margin-bottom:10px;
            ">
              Login Required
            </h2>

            <p style="
              color:#aaa;
              margin-bottom:20px;
              font-size:14px;
            ">
              Please login to access your wallet.
            </p>

            <button id="walletLoginBtn" style="
              background:#ffc83d;
              color:#111;
              border:0;
              padding:12px 30px;
              border-radius:8px;
              font-weight:bold;
              cursor:pointer;
            ">
              Login Now
            </button>
          </div>
        </div>
      `;

      el("walletLoginBtn")?.addEventListener("click", () => {
        location.hash = "#login";
      });

      return;
    }

    // =====================================
    // WALLET UI
    // =====================================

    container.innerHTML = `
      <style>
        .wallet-page {
          background:#0b0b0f;
          color:#fff;
          min-height:100vh;
          padding:22px 15px 100px;
          font-family:Arial,sans-serif;
          box-sizing:border-box;
        }

        .wallet-page * {
          box-sizing:border-box;
        }

        .wallet-wrap {
          max-width:650px;
          margin:auto;
        }

        .wallet-title {
          font-size:25px;
          font-weight:800;
          margin-bottom:20px;
        }

        .wallet-card {
          background:linear-gradient(135deg,#302715,#111);
          border:1px solid #80651f;
          border-radius:17px;
          padding:22px;
          margin-bottom:18px;
        }

        .wallet-label {
          color:#aaa;
          font-size:13px;
        }

        .wallet-balance {
          font-size:34px;
          font-weight:bold;
          color:#ffc83d;
          margin-top:10px;
        }

        .wallet-section {
          background:#15151b;
          border:1px solid #292930;
          border-radius:15px;
          padding:17px;
          margin-bottom:17px;
        }

        .wallet-section h3 {
          font-size:17px;
          margin:0 0 15px;
        }

        .wallet-input {
          width:100%;
          padding:13px;
          background:#0c0c11;
          color:white;
          border:1px solid #38383f;
          border-radius:9px;
          margin-bottom:12px;
          outline:none;
          font-size:14px;
        }

        .wallet-input:focus {
          border-color:#eebd36;
        }

        .wallet-btn {
          width:100%;
          padding:13px;
          background:#eebd36;
          color:#111;
          border:0;
          border-radius:9px;
          font-weight:bold;
          font-size:14px;
          cursor:pointer;
        }

        .wallet-btn:disabled {
          opacity:.5;
        }

        .upi-box {
          background:#211d12;
          border:1px solid #80651f;
          padding:15px;
          border-radius:12px;
          margin-bottom:15px;
        }

        .upi-id {
          color:#ffc83d;
          font-size:17px;
          font-weight:bold;
          word-break:break-all;
          margin:12px 0;
        }

        .copy-btn {
          background:#302817;
          color:#ffc83d;
          border:1px solid #80651f;
          padding:9px 15px;
          border-radius:7px;
          cursor:pointer;
        }

        .wallet-note {
          color:#aaa;
          font-size:12px;
          line-height:1.6;
          margin-top:10px;
        }

        .wallet-item {
          background:#101015;
          border:1px solid #292930;
          border-radius:10px;
          padding:13px;
          margin-bottom:9px;
          display:flex;
          justify-content:space-between;
          gap:10px;
          font-size:13px;
        }

        .wallet-muted {
          color:#999;
          font-size:12px;
          margin-top:5px;
        }

        .wallet-status {
          color:#ffc83d;
          text-transform:capitalize;
          font-weight:bold;
        }

        .wallet-empty {
          color:#888;
          font-size:13px;
          padding:10px 0;
        }

        .wallet-error {
          color:#ff7777;
          font-size:13px;
          margin-bottom:12px;
        }

        .wallet-success {
          color:#71d99a;
          font-size:13px;
          margin-bottom:12px;
        }
      </style>

      <div class="wallet-page">
        <div class="wallet-wrap">

          <div class="wallet-title">My Wallet</div>

          <!-- BALANCE -->

          <div class="wallet-card">
            <div class="wallet-label">Available Balance</div>
            <div class="wallet-balance" id="walletBalance">
              ₹0.00
            </div>
            <div class="wallet-muted">
              Your LAMBIX FF wallet
            </div>
          </div>

          <!-- DEPOSIT -->

          <div class="wallet-section">
            <h3>Deposit Money</h3>

            <div class="upi-box">
              <div class="wallet-label">
                Platform Payment UPI
              </div>

              <div class="upi-id" id="paymentUpi">
                Loading UPI...
              </div>

              <button class="copy-btn" id="copyUpiBtn" type="button">
                Copy UPI ID
              </button>

              <div class="wallet-note">
                Pay using your UPI app. Enter the transaction UTR below.
                Balance will be added only after admin verification.
              </div>
            </div>

            <input class="wallet-input"
              type="number"
              id="depositAmount"
              placeholder="Enter deposit amount (Minimum ₹50)"
              min="50"
              max="100000">

            <input class="wallet-input"
              type="text"
              id="depositUTR"
              placeholder="Enter payment UTR / Reference number">

            <div id="depositMessage"></div>

            <button class="wallet-btn" id="depositBtn" type="button">
              Submit Deposit Request
            </button>
          </div>

          <!-- WITHDRAW -->

          <div class="wallet-section">
            <h3>Withdraw Money</h3>

            <input class="wallet-input"
              type="number"
              id="withdrawAmount"
              placeholder="Enter withdrawal amount (Minimum ₹50)"
              min="50"
              max="100000">

            <input class="wallet-input"
              type="text"
              id="withdrawUPI"
              placeholder="Your personal UPI ID">

            <div id="withdrawMessage"></div>

            <button class="wallet-btn" id="withdrawBtn" type="button">
              Submit Withdraw Request
            </button>

            <div class="wallet-note">
              Withdrawal requests are subject to admin verification.
            </div>
          </div>

          <!-- TRANSACTIONS -->

          <div class="wallet-section">
            <h3>Recent Transactions</h3>

            <div id="transactionList">
              <div class="wallet-empty">
                Loading transactions...
              </div>
            </div>
          </div>

          <!-- REQUESTS -->

          <div class="wallet-section">
            <h3>My Requests</h3>

            <div id="requestList">
              <div class="wallet-empty">
                Loading requests...
              </div>
            </div>
          </div>

        </div>
      </div>
    `;

    // =====================================
    // MESSAGE
    // =====================================

    const message = (id, text, success = false) => {
      if (!active()) return;

      const node = el(id);
      if (!node) return;

      node.className = success
        ? "wallet-success"
        : "wallet-error";

      node.textContent = text;
    };

    // =====================================
    // LOAD UPI
    // =====================================

    let paymentUPI = "";

    async function loadUPI() {
      try {
        const { data, error } = await supabase
          .from("app_settings")
          .select("value")
          .eq("key", "upi_id")
          .maybeSingle();

        if (!active()) return;
        if (error) throw error;

        paymentUPI = String(data?.value || "").trim();

        el("paymentUpi").textContent =
          paymentUPI || "UPI not configured";

      } catch (error) {
        console.error("UPI error:", error);

        if (active() && el("paymentUpi")) {
          el("paymentUpi").textContent = "Unable to load UPI";
        }
      }
    }

    // =====================================
    // COPY UPI
    // =====================================

    el("copyUpiBtn")?.addEventListener("click", async () => {
      if (!paymentUPI) {
        alert("UPI ID not configured");
        return;
      }

      try {
        await navigator.clipboard.writeText(paymentUPI);
        alert("UPI ID copied!");
      } catch {
        alert("UPI ID: " + paymentUPI);
      }
    });

    // =====================================
    // LOAD BALANCE
    // =====================================

    async function loadBalance() {
      try {
        const { data, error } = await supabase
          .from("wallet_accounts")
          .select("balance")
          .eq("user_id", user.id)
          .maybeSingle();

        if (!active()) return;
        if (error) throw error;

        el("walletBalance").textContent =
          money(data?.balance || 0);

      } catch (error) {
        console.error("Balance error:", error);

        if (active() && el("walletBalance")) {
          el("walletBalance").textContent = "Unable to load";
        }
      }
    }

    // =====================================
    // TRANSACTIONS
    // =====================================

    async function loadTransactions() {
      const list = el("transactionList");
      if (!list) return;

      try {
        const { data, error } = await supabase
          .from("wallet_transactions")
          .select("id,transaction_type,amount,description,created_at")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })
          .limit(20);

        if (!active()) return;
        if (error) throw error;

        if (!data?.length) {
          list.innerHTML = `
            <div class="wallet-empty">
              No transactions yet.
            </div>
          `;
          return;
        }

        list.innerHTML = data.map(item => `
          <div class="wallet-item">
            <div>
              <strong>${escapeHTML(item.transaction_type)}</strong>

              <div class="wallet-muted">
                ${escapeHTML(item.description || "Wallet transaction")}
              </div>

              <div class="wallet-muted">
                ${escapeHTML(new Date(item.created_at).toLocaleString())}
              </div>
            </div>

            <strong>${money(item.amount)}</strong>
          </div>
        `).join("");

      } catch (error) {
        console.error("Transactions error:", error);

        if (active() && el("transactionList")) {
          el("transactionList").innerHTML = `
            <div class="wallet-empty">
              Unable to load transactions.
            </div>
          `;
        }
      }
    }

    // =====================================
    // REQUEST HISTORY
    // =====================================

    async function loadRequests() {
      const list = el("requestList");
      if (!list) return;

      try {
        const { data, error } = await supabase
          .from("wallet_requests")
          .select("id,request_type,amount,status,created_at")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })
          .limit(20);

        if (!active()) return;
        if (error) throw error;

        if (!data?.length) {
          list.innerHTML = `
            <div class="wallet-empty">
              No requests yet.
            </div>
          `;
          return;
        }

        list.innerHTML = data.map(item => `
          <div class="wallet-item">
            <div>
              <strong>${escapeHTML(item.request_type)}</strong>

              <div class="wallet-muted">
                ${escapeHTML(new Date(item.created_at).toLocaleString())}
              </div>

              <div class="wallet-status">
                ${escapeHTML(item.status)}
              </div>
            </div>

            <strong>${money(item.amount)}</strong>
          </div>
        `).join("");

      } catch (error) {
        console.error("Requests error:", error);

        if (active() && el("requestList")) {
          el("requestList").innerHTML = `
            <div class="wallet-empty">
              Unable to load requests.
            </div>
          `;
        }
      }
    }

    // =====================================
    // DEPOSIT REQUEST
    // =====================================

    el("depositBtn")?.addEventListener("click", async () => {
      const btn = el("depositBtn");
      if (!btn || !active()) return;

      const amount = Number(el("depositAmount")?.value);
      const utr = el("depositUTR")?.value.trim() || "";

      if (!Number.isFinite(amount) || amount < 50 || amount > 100000) {
        message(
          "depositMessage",
          "Amount must be between ₹50 and ₹100000."
        );
        return;
      }

      if (!/^[a-zA-Z0-9]{6,40}$/.test(utr)) {
        message(
          "depositMessage",
          "Enter a valid UTR / reference number."
        );
        return;
      }

      btn.disabled = true;
      btn.textContent = "Submitting...";

      try {
        const { error } = await supabase
          .from("wallet_requests")
          .insert({
            user_id: user.id,
            request_type: "deposit",
            amount,
            payment_details: "UTR: " + utr,
            status: "pending"
          });

        if (!active()) return;
        if (error) throw error;

        message(
          "depositMessage",
          "Deposit request submitted for verification.",
          true
        );

        el("depositAmount").value = "";
        el("depositUTR").value = "";

        await loadRequests();

      } catch (error) {
        console.error("Deposit error:", error);

        message(
          "depositMessage",
          error.message || "Deposit request failed."
        );

      } finally {
        if (active() && btn.isConnected) {
          btn.disabled = false;
          btn.textContent = "Submit Deposit Request";
        }
      }
    });

    // =====================================
    // WITHDRAW REQUEST
    // =====================================

    el("withdrawBtn")?.addEventListener("click", async () => {
      const btn = el("withdrawBtn");
      if (!btn || !active()) return;

      const amount = Number(el("withdrawAmount")?.value);
      const upi = el("withdrawUPI")?.value.trim() || "";

      if (!Number.isFinite(amount) || amount < 50 || amount > 100000) {
        message(
          "withdrawMessage",
          "Amount must be between ₹50 and ₹100000."
        );
        return;
      }

      if (!/^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/.test(upi)) {
        message(
          "withdrawMessage",
          "Enter a valid UPI ID."
        );
        return;
      }

      btn.disabled = true;
      btn.textContent = "Submitting...";

      try {
        const { error } = await supabase
          .from("wallet_requests")
          .insert({
            user_id: user.id,
            request_type: "withdraw",
            amount,
            payment_details: "UPI: " + upi,
            status: "pending"
          });

        if (!active()) return;
        if (error) throw error;

        message(
          "withdrawMessage",
          "Withdrawal request submitted.",
          true
        );

        el("withdrawAmount").value = "";
        el("withdrawUPI").value = "";

        await loadRequests();

      } catch (error) {
        console.error("Withdrawal error:", error);

        message(
          "withdrawMessage",
          error.message || "Withdrawal request failed."
        );

      } finally {
        if (active() && btn.isConnected) {
          btn.disabled = false;
          btn.textContent = "Submit Withdraw Request";
        }
      }
    });

    // =====================================
    // INITIAL LOAD
    // =====================================

    await Promise.all([
      loadUPI(),
      loadBalance(),
      loadTransactions(),
      loadRequests()
    ]);

  } catch (error) {
    console.error("Wallet error:", error);

    if (active()) {
      container.innerHTML = `
        <div style="
          background:#0b0b0f;
          color:white;
          padding:30px;
          min-height:70vh;
          font-family:Arial,sans-serif;
        ">
          <h2>Wallet Error</h2>

          <p style="color:#ff7777;margin-top:15px">
            ${escapeHTML(error.message)}
          </p>
        </div>
      `;
    }
  }
}
