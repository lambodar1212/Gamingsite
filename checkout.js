

import { getCart } from "./menu.js";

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

      .empty-checkout a {
        display: inline-block;
        margin-top: 15px;
        color: #e85d04;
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
  `;
}

export function initCheckout() {
  const form = document.getElementById("checkoutForm");

  if (!form) return;

  form.addEventListener("submit", event => {
    event.preventDefault();

    const cart = getCart();

    if (!cart.length) {
      alert("Your cart is empty!");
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

    // Replace with actual restaurant WhatsApp number.
    const restaurantNumber = "6372826205";

    const whatsappURL =
      "https://wa.me/" + restaurantNumber +
      "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
}

