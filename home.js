
export function Home() {
  return `
    <style>
      .home-page {
        font-family: Arial, sans-serif;
        color: #222;
      }

      .hero {
        min-height: 570px;
        padding: 80px 7%;
        display: flex;
        align-items: center;
        background:
          linear-gradient(90deg, rgba(0,0,0,.85), rgba(0,0,0,.25)),
          url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600")
          center/cover;
        color: white;
      }

      .hero-content {
        max-width: 650px;
      }

      .hero-tag {
        display: inline-block;
        background: #e85d04;
        padding: 9px 16px;
        border-radius: 30px;
        font-size: 13px;
        font-weight: bold;
        margin-bottom: 20px;
      }

      .hero h1 {
        font-size: clamp(38px, 6vw, 68px);
        line-height: 1.12;
        margin: 0 0 20px;
      }

      .hero h1 span {
        color: #ff7b22;
      }

      .hero p {
        font-size: 17px;
        line-height: 1.8;
        color: #eee;
        max-width: 520px;
      }

      .hero-buttons {
        display: flex;
        gap: 15px;
        flex-wrap: wrap;
        margin-top: 30px;
      }

      .hero-btn {
        display: inline-block;
        text-decoration: none;
        padding: 15px 25px;
        border-radius: 7px;
        font-weight: bold;
        transition: .3s;
      }

      .primary-btn {
        background: #e85d04;
        color: white;
      }

      .primary-btn:hover {
        background: #c94b00;
        transform: translateY(-3px);
      }

      .outline-btn {
        border: 1px solid white;
        color: white;
      }

      .outline-btn:hover {
        background: white;
        color: #222;
      }

      .home-section {
        padding: 75px 7%;
      }

      .section-heading {
        text-align: center;
        margin-bottom: 40px;
      }

      .section-heading small {
        color: #e85d04;
        font-weight: bold;
        letter-spacing: 2px;
      }

      .section-heading h2 {
        font-size: 35px;
        margin: 12px 0;
      }

      .section-heading p {
        color: #777;
      }

      .food-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 25px;
      }

      .food-card {
        background: white;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 5px 25px rgba(0,0,0,.08);
        transition: .3s;
      }

      .food-card:hover {
        transform: translateY(-7px);
      }

      .food-card img {
        width: 100%;
        height: 220px;
        object-fit: cover;
      }

      .food-info {
        padding: 20px;
      }

      .food-info h3 {
        margin: 0 0 10px;
        font-size: 20px;
      }

      .food-info p {
        color: #777;
        font-size: 14px;
        line-height: 1.6;
      }

      .food-bottom {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 20px;
      }

      .food-price {
        color: #e85d04;
        font-size: 21px;
        font-weight: bold;
      }

      .food-order {
        background: #e85d04;
        color: white;
        text-decoration: none;
        padding: 10px 15px;
        border-radius: 6px;
        font-size: 13px;
      }

      .offer-section {
        margin: 20px 7% 70px;
        padding: 55px 30px;
        border-radius: 15px;
        background: #fff1e8;
        text-align: center;
      }

      .offer-section h2 {
        font-size: 32px;
        margin: 10px 0;
      }

      .offer-section p {
        color: #666;
        line-height: 1.7;
      }

      .offer-section a {
        display: inline-block;
        background: #e85d04;
        color: white;
        padding: 13px 25px;
        border-radius: 7px;
        text-decoration: none;
        margin-top: 15px;
        font-weight: bold;
      }

      @media(max-width: 768px) {
        .hero {
          min-height: 500px;
          padding: 65px 6%;
        }

        .hero p {
          font-size: 15px;
        }

        .home-section {
          padding: 55px 5%;
        }

        .food-grid {
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
        }

        .food-card img {
          height: 160px;
        }

        .food-info {
          padding: 13px;
        }

        .food-info h3 {
          font-size: 16px;
        }

        .food-price {
          font-size: 17px;
        }

        .food-order {
          padding: 9px;
        }
      }

      @media(max-width: 450px) {
        .food-grid {
          grid-template-columns: 1fr;
        }

        .food-card img {
          height: 210px;
        }

        .section-heading h2 {
          font-size: 28px;
        }

        .offer-section h2 {
          font-size: 25px;
        }
      }
    </style>

    <div class="home-page">

      <!-- HERO SECTION -->

      <section class="hero" id="home">
        <div class="hero-content">

          <span class="hero-tag">
            <i class="fa-solid fa-fire"></i>
            FRESH & DELICIOUS FOOD
          </span>

          <h1>
            Taste The Best
            <span>Food</span> In Town
          </h1>

          <p>
            Welcome to FoodieHub! Enjoy delicious meals,
            fresh ingredients and unforgettable flavours.
            Your favourite food is just one click away.
          </p>

          <div class="hero-buttons">
            <a href="#menu" class="hero-btn primary-btn">
              Explore Menu
              <i class="fa-solid fa-arrow-right"></i>
            </a>

            <a href="#booking" class="hero-btn outline-btn">
              Book A Table
            </a>
          </div>

        </div>
      </section>

      <!-- POPULAR FOOD -->

      <section class="home-section" id="menu">

        <div class="section-heading">
          <small>OUR SPECIAL MENU</small>
          <h2>Popular Dishes</h2>
          <p>Discover our most loved and delicious dishes.</p>
        </div>

        <div class="food-grid">

          <div class="food-card">
            <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700"
              alt="Burger">

            <div class="food-info">
              <h3>Classic Burger</h3>
              <p>Juicy burger with fresh vegetables and cheese.</p>

              <div class="food-bottom">
                <span class="food-price">₹149</span>
                <a href="#menu" class="food-order">Order Now</a>
              </div>
            </div>
          </div>

          <div class="food-card">
            <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700"
              alt="Pizza">

            <div class="food-info">
              <h3>Cheese Pizza</h3>
              <p>Delicious pizza loaded with cheese and toppings.</p>

              <div class="food-bottom">
                <span class="food-price">₹249</span>
                <a href="#menu" class="food-order">Order Now</a>
              </div>
            </div>
          </div>

          <div class="food-card">
            <img src="https://images.unsplash.com/photo-1559847844-5315695dadae?w=700"
              alt="Pasta">

            <div class="food-info">
              <h3>Special Pasta</h3>
              <p>Creamy pasta with a rich and delicious flavour.</p>

              <div class="food-bottom">
                <span class="food-price">₹199</span>
                <a href="#menu" class="food-order">Order Now</a>
              </div>
            </div>
          </div>

        </div>
      </section>

      <!-- OFFER SECTION -->

      <section class="offer-section">

        <small>LIMITED TIME OFFER</small>

        <h2>Get 20% OFF On Your First Order!</h2>

        <p>
          Enjoy your favourite meals at special prices.
          Visit us today and make your day delicious.
        </p>

        <a href="#menu">
          Order Today
          <i class="fa-solid fa-arrow-right"></i>
        </a>

      </section>

    </div>
  `;
}

export function initHome() {
  // Home page initialization
}


