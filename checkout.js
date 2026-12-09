
import { getCart } from "./menu.js";

/* =================================
   CHECKOUT PAGE
================================= */

export function Checkout() {
  const cart = getCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );

  const itemsHTML = cart.length
    ? cart.map(item => `
        <div class="checkout-item">
          <span>${item.name} × ${item.qty}</span>
          <strong>₹${item.price * item.qty}</strong>
        </div>
      `).join("")
    : `<p>Your cart is empty. Please select some food.</p>`;

  return `
    <style>
      .checkout-page {
        padding: 50px 6%;
        background: #fafafa;
        min-height: 100vh;
        font-family: Arial, sans-serif;
        color: #222;
      }

      .checkout-heading {
        text-align: center;
        margin-bottom: 35px;
      }

      .checkout-heading small {
        color: #e85d04;
        font-weight: bold;
        letter-spacing: 2px;
      }

      .checkout-heading h1 {
        font-size: 35px;
        margin: 12px 0;
      }

      .checkout-layout {
        display: grid;
        grid-template-columns: 1.5fr 1fr;
        gap: 25px;
        max-width: 1100px;
        margin: auto;
      }

      .checkout-card {
        background: white;
        border: 1px solid #eee;
        padding: 25px;
        border-radius: 12px;
        box-shadow: 0 5px 20px rgba(0,0,0,.04);
      }

      .checkout-card h2 {
        font-size: 21px;
        margin: 0 0 22px;
      }

      .checkout-field {
        margin-bottom: 18px;
      }

      .checkout-field label {
        display: block;
        font-size: 14px;
        font-weight: bold;
        margin-bottom: 8px;
      }

      .checkout-field input,
      .checkout-field textarea,
      .checkout-field select {
        width: 100%;
        box-sizing: border-box;
        padding: 13px;
        border: 1px solid #ddd;
        border-radius: 7px;
        outline: none;
        font-size: 14px;
        background: white;
      }

      .checkout-field input:focus,
      .checkout-field textarea:focus,
      .checkout-field select:focus {
        border-color: #e85d04;
      }

      .checkout-field textarea {
        resize: vertical;
        min-height: 90px;
      }

      .checkout-item {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        padding: 13px 0;
        border-bottom: 1px solid #eee;
        font-size: 14px;
      }

      .checkout-item strong {
        color: #e85d04;
      }

      .checkout-total {
        display: flex;
        justify-content: space-between;
        margin-top: 22px;
        font-size: 21px;
        font-weight: bold;
      }

      .checkout-total strong {
        color: #e85d04;
      }

      .checkout-submit {
        width: 100%;
        padding: 15px;
        margin-top: 25px;
        border: none;
        border-radius: 7px;
        background: #e85d04;
        color: white;
        font-size: 15px;
        font-weight: bold;
        cursor: pointer;
      }

      .checkout-submit:hover {
        background: #c94b00;
      }

      .checkout-note {
        color: #777;
        font-size: 12px;
        line-height: 1.6;
        margin-top: 15px;
      }

      .empty-checkout {
        text-align: center;
        padding: 30px 10px;
      }

      .empty-checkout i {
        color: #e85d04;
      }

      .empty-checkout a {
        display: inline-block;
        margin-top: 15px;
        color: #e85d04;
        text-decoration: none;
        font-weight: bold;
      }

      /* CUSTOM POPUP */

      .checkout-popup {
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,.60);
        z-index: 999999;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
      }

      .checkout-popup-box {
        background: white;
        width: 100%;
        max-width: 380px;
        padding: 30px 25px;
        border-radius: 20px;
        text-align: center;
        box-shadow: 0 15px 50px rgba(0,0,0,.2);
        animation: checkoutPopupShow .3s ease;
      }

      .checkout-popup-icon {
        width: 70px;
        height: 70px;
        margin: auto auto 18px;
        background: #fff0e5;
        color: #e85d04;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 30px;
      }

      .checkout-popup-box h3 {
        margin: 0 0 10px;
        font-size: 23px;
        color: #222;
      }

      .checkout-popup-box p {
        color: #777;
        font-size: 14px;
        line-height: 1.6;
        margin-bottom: 22px;
      }

      .checkout-popup-buttons {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .checkout-popup-buttons button {
        padding: 13px;
        border: none;
        border-radius: 9px;
        font-size: 14px;
        font-weight: bold;
        cursor: pointer;
      }

      .checkout-popup-ok {
        background: #e85d04;
        color: white;
      }

      .checkout-popup-menu {
        background: #fff0e5;
        color: #e85d04;
      }

      @keyframes checkoutPopupShow {
        from {
          opacity: 0;
          transform: scale(.85) translateY(15px);
        }
        to {
          opacity: 1;
          transform: scale(1) translateY(0);
        }
      }

      @media(max-width: 750px) {
        .checkout-layout {
          grid-template-columns: 1fr;
        }

        .checkout-page {
          padding: 35px 5%;
        }

        .checkout-card {
          padding: 18px;
        }

        .checkout-heading h1 {
          font-size: 29px;
        }
      }
    </style>

    <section class="checkout-page">

      <div class="checkout-heading">
        <small>FOODIEHUB RESTAURANT</small>
        <h1>Complete Your Order</h1>
        <p>Fresh food delivered with love.</p>
      </div>

      ${cart.length ? `
        <form id="checkoutForm" class="checkout-layout">

          <div class="checkout-card">
            <h2>
              <i class="fa-solid fa-user"></i>
              Customer Details
            </h2>

            <div class="checkout-field">
              <label>Full Name *</label>
              <input type="text"
                name="customerName"
                placeholder="Enter your name"
                maxlength="70"
                required>
            </div>

            <div class="checkout-field">
              <label>Mobile Number *</label>
              <input type="tel"
                name="phone"
                placeholder="10 digit mobile number"
                pattern="[6-9][0-9]{9}"
                maxlength="10"
                required>
            </div>

            <div class="checkout-field">
              <label>Delivery Address *</label>
              <textarea name="address"
                placeholder="House number, street, city, PIN code"
                maxlength="400"
                required></textarea>
            </div>

            <div class="checkout-field">
              <label>Payment Method *</label>
              <select name="payment" required>
                <option value="Cash on Delivery">Cash on Delivery</option>
                <option value="UPI">UPI (Confirm with restaurant)</option>
              </select>
            </div>

            <div class="checkout-field">
              <label>Order Notes (Optional)</label>
              <textarea name="notes"
                placeholder="Any special instructions?"
                maxlength="300"></textarea>
            </div>

            <button type="submit" class="checkout-submit">
              <i class="fa-brands fa-whatsapp"></i>
              Place Order on WhatsApp
            </button>

            <p class="checkout-note">
              Your order details will be shared with the restaurant
              through WhatsApp. Order confirmation is subject to
              restaurant approval.
            </p>
          </div>

          <div class="checkout-card">
            <h2>
              <i class="fa-solid fa-bag-shopping"></i>
              Order Summary
            </h2>

            ${itemsHTML}

            <div class="checkout-total">
              <span>Total</span>
              <strong>₹${total}</strong>
            </div>

            <p class="checkout-note">
              Delivery charges, if applicable, will be confirmed
              by the restaurant.
            </p>
          </div>

        </form>
      ` : `
        <div class="checkout-card empty-checkout">
          <i class="fa-solid fa-cart-shopping fa-3x"></i>
          <h2>Your Cart Is Empty</h2>
          <p>Please add some delicious food first.</p>
          <a href="#menu">Explore Menu</a>
        </div>
      `}

    </section>

    <!-- CUSTOM EMPTY CART POPUP -->

    <div class="checkout-popup" id="checkout-popup">

      <div class="checkout-popup-box">

        <div class="checkout-popup-icon">
          <i class="fa-solid fa-basket-shopping"></i>
        </div>

        <h3 id="checkout-popup-title">
          Your Cart Is Empty
        </h3>

        <p id="checkout-popup-message">
          Please add some delicious food before checkout!
        </p>

        <div class="checkout-popup-buttons">

          <button class="checkout-popup-ok"
            id="checkout-popup-ok">
            Got it
          </button>

          <button class="checkout-popup-menu"
            id="checkout-popup-menu">
            <i class="fa-solid fa-utensils"></i>
            Explore Menu
          </button>

        </div>

      </div>

    </div>
  `;
}

/* =================================
   CUSTOM MESSAGE FUNCTION
================================= */

function showCheckoutMessage(title, message) {

  const popup = document.getElementById("checkout-popup");

  if (!popup) return;

  document.getElementById("checkout-popup-title").textContent = title;

  document.getElementById("checkout-popup-message").textContent = message;

  popup.style.display = "flex";
}

/* =================================
   INIT CHECKOUT
================================= */

export function initCheckout() {

  const form = document.getElementById("checkoutForm");

  const popup = document.getElementById("checkout-popup");

  const ok = document.getElementById("checkout-popup-ok");

  const menu = document.getElementById("checkout-popup-menu");

  // Close popup
  if (ok) {
    ok.onclick = () => {
      popup.style.display = "none";
    };
  }

  // Explore menu
  if (menu) {
    menu.onclick = () => {
      popup.style.display = "none";
      window.location.hash = "#menu";
    };
  }

  // Click outside popup
  if (popup) {
    popup.onclick = (event) => {
      if (event.target === popup) {
        popup.style.display = "none";
      }
    };
  }

  // Empty cart popup
  const cart = getCart();

  if (!cart.length) {
    showCheckoutMessage(
      "Your Cart Is Empty",
      "Please add some delicious food before checkout!"
    );
  }

  if (!form) return;

  /* =================================
     PLACE ORDER
  ================================= */

  form.addEventListener("submit", event => {

    event.preventDefault();

    const cart = getCart();

    if (!cart.length) {
      showCheckoutMessage(
        "Your Cart Is Empty",
        "Please add some delicious food before checkout!"
      );
      return;
    }

    if (!form.reportValidity()) return;

    const data = new FormData(form);

    const name = data.get("customerName").trim();
    const phone = data.get("phone").trim();
    const address = data.get("address").trim();
    const payment = data.get("payment");
    const notes = data.get("notes").trim();

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.qty, 0
    );

    const orderItems = cart.map(item =>
      `${item.name} x ${item.qty} = Rs.${item.price * item.qty}`
    ).join("\n");

    const message = `
NEW FOOD ORDER - FOODIEHUB

Customer: ${name}
Phone: ${phone}

DELIVERY ADDRESS:
${address}

ORDER ITEMS:
${orderItems}

TOTAL: Rs.${total}

PAYMENT: ${payment}
NOTES: ${notes || "None"}

Please confirm this order.
    `.trim();

    // Restaurant WhatsApp number
    const restaurantNumber = "6372826205";

    const whatsappURL =
      "https://wa.me/" + restaurantNumber +
      "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

  });
}
