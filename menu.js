
const foodItems = [
  {
    id: 1,
    name: "Classic Burger",
    category: "Burger",
    price: 149,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    description: "Fresh vegetables, cheese and juicy patty."
  },
  {
    id: 2,
    name: "Cheese Burger",
    category: "Burger",
    price: 199,
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=600",
    description: "Double cheese with delicious crispy patty."
  },
  {
    id: 3,
    name: "Cheese Pizza",
    category: "Pizza",
    price: 249,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    description: "Loaded cheese pizza with fresh toppings."
  },
  {
    id: 4,
    name: "Veg Pizza",
    category: "Pizza",
    price: 199,
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600",
    description: "Fresh vegetables with delicious pizza sauce."
  },
  {
    id: 5,
    name: "White Sauce Pasta",
    category: "Pasta",
    price: 199,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
    description: "Creamy pasta with rich white sauce."
  },
  {
    id: 6,
    name: "Red Sauce Pasta",
    category: "Pasta",
    price: 179,
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600",
    description: "Italian pasta with special red sauce."
  },
  {
    id: 7,
    name: "French Fries",
    category: "Snacks",
    price: 99,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600",
    description: "Crispy golden french fries."
  },
  {
    id: 8,
    name: "Cold Coffee",
    category: "Drinks",
    price: 89,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
    description: "Refreshing chilled creamy coffee."
  }
];

let activeCategory = "All";
let cart = [];

const categories = [
  "All", "Burger", "Pizza", "Pasta", "Snacks", "Drinks"
];

/* =================================
   HELPERS
================================= */

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

/* =================================
   FOOD CARDS
================================= */

function renderFoodCards() {

  const grid = document.getElementById("menuGrid");
  const search = document.getElementById("menuSearch");

  if (!grid) return;

  const query = search?.value.toLowerCase().trim() || "";

  const filtered = foodItems.filter(item => {

    const categoryMatch =
      activeCategory === "All" ||
      item.category === activeCategory;

    const searchMatch =
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);

    return categoryMatch && searchMatch;
  });

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="menu-empty">
        <i class="fa-solid fa-magnifying-glass"></i>
        <h3>No food found</h3>
        <p>Try another search.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <article class="menu-card">

      <div class="menu-image">
        <img
          src="${item.image}"
          alt="${escapeHTML(item.name)}"
          loading="lazy"
        >

        <span class="menu-category">
          ${escapeHTML(item.category)}
        </span>
      </div>

      <div class="menu-info">

        <h3>${escapeHTML(item.name)}</h3>

        <p>${escapeHTML(item.description)}</p>

        <div class="menu-bottom">

          <strong>₹${item.price}</strong>

          <button class="add-cart" data-id="${item.id}">
            <i class="fa-solid fa-plus"></i>
            Add
          </button>

        </div>
      </div>

    </article>
  `).join("");
}

/* =================================
   CART
================================= */

function renderCart() {

  const count = document.getElementById("cartCount");
  const total = document.getElementById("cartTotal");
  const cartItems = document.getElementById("cartItems");

  const quantity = cart.reduce(
    (sum, item) => sum + item.qty, 0
  );

  const amount = cart.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );

  if (count) count.textContent = quantity;

  if (total) total.textContent = "₹" + amount;

  if (cartItems) {

    cartItems.innerHTML = cart.length

      ? cart.map(item => `
        <div class="cart-row">

          <div>
            <strong>${escapeHTML(item.name)}</strong>
            <p>₹${item.price} × ${item.qty}</p>
          </div>

          <div class="cart-actions">

            <button
              data-action="minus"
              data-id="${item.id}"
            >−</button>

            <span>${item.qty}</span>

            <button
              data-action="plus"
              data-id="${item.id}"
            >+</button>

          </div>

        </div>
      `).join("")

      : "<p>Your cart is empty.</p>";
  }
}

/* =================================
   ADD TO CART + AUTO SCROLL
================================= */

function addToCart(id) {

  const product = foodItems.find(item => item.id === id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {

    existing.qty++;

  } else {

    cart.push({
      ...product,
      qty: 1
    });

  }

  renderCart();

  // Automatic scroll to cart

  requestAnimationFrame(() => {

    document.getElementById("cartSection")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

  });

}

/* =================================
   UPDATE QUANTITY
================================= */

function updateQuantity(id, action) {

  const item = cart.find(product => product.id === id);

  if (!item) return;

  if (action === "plus") {
    item.qty++;
  }

  if (action === "minus") {
    item.qty--;
  }

  cart = cart.filter(product => product.qty > 0);

  renderCart();
}

/* =================================
   EMPTY CART POPUP
================================= */

function showCartMessage() {

  const popup = document.getElementById("menu-cart-popup");

  if (popup) {
    popup.style.display = "flex";
  }

}

function closeCartMessage() {

  const popup = document.getElementById("menu-cart-popup");

  if (popup) {
    popup.style.display = "none";
  }

}

/* =================================
   MENU HTML + CSS
================================= */

export function Menu() {

  return `

    <style>

      .menu-page {
        padding: 55px 6%;
        font-family: Arial, sans-serif;
        background: #fff;
        min-height: 100vh;
        color: #222;
      }

      .menu-header {
        text-align: center;
        margin-bottom: 35px;
      }

      .menu-header small {
        color: #e85d04;
        font-weight: bold;
        letter-spacing: 2px;
      }

      .menu-header h1 {
        font-size: 38px;
        margin: 12px 0;
      }

      .menu-header p {
        color: #777;
      }

      .menu-search {
        max-width: 550px;
        margin: 25px auto;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 14px 18px;
        border: 1px solid #eee;
        border-radius: 9px;
        background: #fafafa;
      }

      .menu-search i {
        color: #e85d04;
      }

      .menu-search input {
        width: 100%;
        border: none;
        outline: none;
        background: transparent;
        font-size: 15px;
      }

      .category-list {
        display: flex;
        justify-content: center;
        gap: 12px;
        flex-wrap: wrap;
        margin: 30px 0;
      }

      .category-btn {
        border: 1px solid #eee;
        padding: 11px 20px;
        border-radius: 30px;
        background: white;
        cursor: pointer;
        font-weight: 600;
        color: #555;
        transition: .3s;
      }

      .category-btn.active,
      .category-btn:hover {
        background: #e85d04;
        color: white;
        border-color: #e85d04;
      }

      .menu-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 25px;
      }

      .menu-card {
        border: 1px solid #eee;
        border-radius: 12px;
        overflow: hidden;
        background: white;
        transition: .3s;
      }

      .menu-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 25px rgba(0,0,0,.08);
      }

      .menu-image {
        height: 210px;
        position: relative;
      }

      .menu-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .menu-category {
        position: absolute;
        top: 12px;
        left: 12px;
        background: #e85d04;
        color: white;
        padding: 7px 12px;
        border-radius: 20px;
        font-size: 12px;
      }

      .menu-info {
        padding: 18px;
      }

      .menu-info h3 {
        margin: 0 0 10px;
      }

      .menu-info p {
        color: #777;
        font-size: 14px;
        line-height: 1.5;
        min-height: 42px;
      }

      .menu-bottom {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 18px;
      }

      .menu-bottom strong {
        color: #e85d04;
        font-size: 22px;
      }

      .add-cart {
        border: none;
        background: #e85d04;
        color: white;
        padding: 11px 17px;
        border-radius: 6px;
        cursor: pointer;
        font-weight: bold;
      }

      .cart-box {
        margin-top: 50px;
        padding: 25px;
        background: #fff5ed;
        border-radius: 12px;
        scroll-margin-top: 25px;
      }

      .cart-box h2 {
        margin-top: 0;
      }

      .cart-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        padding: 12px 0;
        border-bottom: 1px solid #f0dfd2;
      }

      .cart-row p {
        color: #777;
        margin: 5px 0 0;
      }

      .cart-actions {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .cart-actions button {
        width: 28px;
        height: 28px;
        border: none;
        border-radius: 5px;
        background: #e85d04;
        color: white;
        cursor: pointer;
        font-size: 17px;
      }

      .cart-total-row {
        display: flex;
        justify-content: space-between;
        margin-top: 20px;
        font-size: 20px;
        font-weight: bold;
      }

      .checkout-btn {
        display: block;
        width: 100%;
        border: none;
        padding: 15px;
        margin-top: 20px;
        background: #222;
        color: white;
        border-radius: 7px;
        font-size: 15px;
        cursor: pointer;
      }

      .menu-empty {
        grid-column: 1/-1;
        text-align: center;
        padding: 50px;
        color: #777;
      }

      /* POPUP */

      .menu-cart-popup {
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,.60);
        z-index: 999999;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
      }

      .menu-popup-box {
        background: white;
        width: 100%;
        max-width: 370px;
        padding: 30px 25px;
        border-radius: 20px;
        text-align: center;
        box-shadow: 0 15px 50px rgba(0,0,0,.2);
        animation: menuPopupShow .3s ease;
      }

      .menu-popup-icon {
        width: 70px;
        height: 70px;
        margin: 0 auto 18px;
        background: #fff0e5;
        color: #e85d04;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 30px;
      }

      .menu-popup-box h3 {
        margin: 0 0 10px;
        font-size: 23px;
        color: #222;
      }

      .menu-popup-box p {
        color: #777;
        font-size: 14px;
        line-height: 1.6;
        margin-bottom: 22px;
      }

      .menu-popup-box button {
        width: 100%;
        padding: 13px;
        border: none;
        border-radius: 9px;
        background: #e85d04;
        color: white;
        font-size: 15px;
        font-weight: bold;
        cursor: pointer;
      }

      @keyframes menuPopupShow {
        from {
          opacity: 0;
          transform: scale(.85) translateY(15px);
        }
        to {
          opacity: 1;
          transform: scale(1) translateY(0);
        }
      }

      @media(max-width: 768px) {

        .menu-page {
          padding: 40px 5%;
        }

        .menu-grid {
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }

        .menu-image {
          height: 155px;
        }

        .menu-info {
          padding: 12px;
        }

        .menu-info h3 {
          font-size: 16px;
        }

        .menu-bottom strong {
          font-size: 18px;
        }

        .add-cart {
          padding: 9px 11px;
        }

      }

      @media(max-width: 450px) {

        .menu-grid {
          grid-template-columns: 1fr;
        }

        .menu-image {
          height: 220px;
        }

        .menu-header h1 {
          font-size: 30px;
        }

      }

    </style>

    <section class="menu-page" id="menu">

      <div class="menu-header">

        <small>FOODIEHUB RESTAURANT</small>

        <h1>Explore Our Menu</h1>

        <p>
          Fresh ingredients. Amazing taste. Every single day.
        </p>

      </div>

      <div class="menu-search">

        <i class="fa-solid fa-magnifying-glass"></i>

        <input
          id="menuSearch"
          type="search"
          placeholder="Search your favourite food..."
        >

      </div>

      <div class="category-list" id="categoryList">

        ${categories.map(category => `
          <button
            class="category-btn ${category === activeCategory ? "active" : ""}"
            data-category="${category}"
          >
            ${category}
          </button>
        `).join("")}

      </div>

      <div class="menu-grid" id="menuGrid"></div>

      <!-- CART SECTION -->

      <div class="cart-box" id="cartSection">

        <h2>
          <i class="fa-solid fa-cart-shopping"></i>
          Your Cart (<span id="cartCount">0</span>)
        </h2>

        <div id="cartItems">
          <p>Your cart is empty.</p>
        </div>

        <div class="cart-total-row">

          <span>Total</span>

          <span id="cartTotal">₹0</span>

        </div>

        <button class="checkout-btn" id="checkoutBtn">

          Proceed to Checkout

          <i class="fa-solid fa-arrow-right"></i>

        </button>

      </div>

    </section>

    <!-- EMPTY CART POPUP -->

    <div class="menu-cart-popup" id="menu-cart-popup">

      <div class="menu-popup-box">

        <div class="menu-popup-icon">
          <i class="fa-solid fa-basket-shopping"></i>
        </div>

        <h3>Your Cart Is Empty</h3>

        <p>
          Please add some delicious food to your cart
          before proceeding to checkout!
        </p>

        <button id="menu-popup-ok">
          Got it
        </button>

      </div>

    </div>

  `;
}

/* =================================
   GET CART
================================= */

export function getCart() {

  return cart.map(item => ({ ...item }));

}

/* =================================
   INIT MENU
================================= */

export function initMenu() {

  const grid = document.getElementById("menuGrid");
  const search = document.getElementById("menuSearch");
  const categoryList = document.getElementById("categoryList");
  const checkout = document.getElementById("checkoutBtn");

  const cartItems = document.getElementById("cartItems");
  const popup = document.getElementById("menu-cart-popup");
  const popupOK = document.getElementById("menu-popup-ok");

  if (!grid || !search || !categoryList || !checkout) return;

  activeCategory = "All";

  renderFoodCards();
  renderCart();

  // CATEGORY FILTER

  categoryList.addEventListener("click", event => {

    const button = event.target.closest("[data-category]");

    if (!button) return;

    activeCategory = button.dataset.category;

    categoryList.querySelectorAll(".category-btn")
      .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    renderFoodCards();

  });

  // SEARCH

  search.addEventListener("input", renderFoodCards);

  // ADD FOOD

  grid.addEventListener("click", event => {

    const button = event.target.closest(".add-cart");

    if (!button) return;

    addToCart(Number(button.dataset.id));

  });

  // CART QUANTITY

  cartItems?.addEventListener("click", event => {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    updateQuantity(
      Number(button.dataset.id),
      button.dataset.action
    );

  });

  // CLOSE POPUP

  popupOK?.addEventListener("click", closeCartMessage);

  popup?.addEventListener("click", event => {

    if (event.target === popup) {
      closeCartMessage();
    }

  });

  // CHECKOUT

  checkout.addEventListener("click", () => {

    if (!cart.length) {

      showCartMessage();

      return;

    }

    window.location.hash = "checkout";

  });

}
