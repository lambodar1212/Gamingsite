
export function About() {
  return `
  <style>
    .about-page {
      font-family: Arial, sans-serif;
      color: #292929;
      overflow: hidden;
    }

    .about-hero {
      min-height: 250px;
      background: linear-gradient(#0009,#0009),
        url("https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400")
        center/cover;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: white;
      padding: 50px 20px;
    }

    .about-hero h1 {
      font-size: clamp(35px, 6vw, 55px);
      margin: 0 0 12px;
    }

    .about-hero p {
      color: #eee;
      font-size: 15px;
    }

    .about-container {
      max-width: 1150px;
      margin: auto;
      padding: 75px 20px;
    }

    .about-story {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 50px;
      align-items: center;
    }

    .about-image {
      position: relative;
    }

    .about-image img {
      width: 100%;
      height: 390px;
      object-fit: cover;
      border-radius: 15px;
      display: block;
    }

    .about-badge {
      position: absolute;
      bottom: 20px;
      right: -15px;
      background: #e85d04;
      color: white;
      padding: 18px 24px;
      border-radius: 10px;
      text-align: center;
      font-weight: bold;
    }

    .about-badge strong {
      display: block;
      font-size: 30px;
    }

    .about-tag {
      color: #e85d04;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 2px;
      font-size: 13px;
    }

    .about-content h2 {
      font-size: 36px;
      margin: 12px 0 18px;
      line-height: 1.2;
    }

    .about-content p {
      color: #777;
      line-height: 1.8;
      font-size: 15px;
      margin-bottom: 15px;
    }

    .about-btn {
      display: inline-block;
      background: #e85d04;
      color: white;
      padding: 13px 25px;
      border-radius: 7px;
      text-decoration: none;
      margin-top: 12px;
      font-weight: bold;
      transition: .3s;
    }

    .about-btn:hover {
      background: #c94d00;
      transform: translateY(-3px);
    }

    .about-features {
      background: #fff8f2;
      padding: 65px 20px;
    }

    .about-section-title {
      text-align: center;
      margin-bottom: 40px;
    }

    .about-section-title h2 {
      font-size: 32px;
      margin: 10px 0;
    }

    .about-section-title p {
      color: #777;
    }

    .about-feature-grid {
      max-width: 1150px;
      margin: auto;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 22px;
    }

    .about-feature {
      background: white;
      padding: 30px 22px;
      text-align: center;
      border-radius: 12px;
      box-shadow: 0 5px 20px #00000008;
      transition: .3s;
    }

    .about-feature:hover {
      transform: translateY(-7px);
      box-shadow: 0 10px 25px #00000012;
    }

    .about-feature i {
      width: 65px;
      height: 65px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: #fff0e5;
      color: #e85d04;
      font-size: 27px;
      border-radius: 50%;
      margin-bottom: 18px;
    }

    .about-feature h3 {
      margin: 5px 0 12px;
      font-size: 20px;
    }

    .about-feature p {
      color: #777;
      line-height: 1.7;
      font-size: 14px;
    }

    .about-chef {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 45px;
      align-items: center;
    }

    .about-chef img {
      width: 100%;
      height: 350px;
      object-fit: cover;
      border-radius: 15px;
    }

    .about-chef h2 {
      font-size: 32px;
      margin: 12px 0;
    }

    .about-chef p {
      color: #777;
      line-height: 1.8;
    }

    .about-cta {
      background: linear-gradient(120deg,#e85d04,#ff8c42);
      color: white;
      text-align: center;
      padding: 65px 20px;
    }

    .about-cta h2 {
      font-size: 32px;
      margin: 0 0 12px;
    }

    .about-cta p {
      margin-bottom: 25px;
    }

    .about-cta a {
      display: inline-block;
      background: white;
      color: #e85d04;
      padding: 13px 28px;
      border-radius: 7px;
      text-decoration: none;
      font-weight: bold;
    }

    @media(max-width: 768px) {
      .about-container {
        padding: 50px 18px;
      }

      .about-story,
      .about-chef {
        grid-template-columns: 1fr;
        gap: 30px;
      }

      .about-image img {
        height: 280px;
      }

      .about-badge {
        right: 10px;
      }

      .about-content h2,
      .about-chef h2 {
        font-size: 29px;
      }

      .about-feature-grid {
        grid-template-columns: 1fr;
      }

      .about-chef img {
        height: 280px;
      }
    }
  </style>

  <section class="about-page">

    <div class="about-hero">
      <div>
        <h1>About Our Restaurant</h1>
        <p>Discover Our Story, Passion & Delicious Food</p>
      </div>
    </div>

    <div class="about-container">
      <div class="about-story">

        <div class="about-image">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900"
            alt="Restaurant interior">
          <div class="about-badge">
            <strong>10+</strong>
            Years Experience
          </div>
        </div>

        <div class="about-content">
          <span class="about-tag">Our Story</span>
          <h2>We Serve Delicious Food With Love</h2>

          <p>
            Welcome to FoodieHub! We believe that great food brings
            people together. Our passion is to serve delicious,
            fresh and quality food for every customer.
          </p>

          <p>
            From carefully selected ingredients to beautiful
            presentation, we focus on making every meal special.
            Your happiness is our biggest achievement.
          </p>

          <a href="#menu" class="about-btn">
            Explore Our Menu
            <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>

      </div>
    </div>

    <section class="about-features">

      <div class="about-section-title">
        <span class="about-tag">Why Choose Us</span>
        <h2>What Makes Us Special?</h2>
        <p>We make every meal a memorable experience.</p>
      </div>

      <div class="about-feature-grid">

        <div class="about-feature">
          <i class="fa-solid fa-leaf"></i>
          <h3>Fresh Ingredients</h3>
          <p>We focus on fresh ingredients and delicious flavours.</p>
        </div>

        <div class="about-feature">
          <i class="fa-solid fa-utensils"></i>
          <h3>Quality Food</h3>
          <p>Every dish is prepared with care and attention.</p>
        </div>

        <div class="about-feature">
          <i class="fa-solid fa-truck-fast"></i>
          <h3>Fast Delivery</h3>
          <p>Enjoy your favourite food delivered to your doorstep.</p>
        </div>

      </div>
    </section>

    <div class="about-container">
      <div class="about-chef">

        <img
          src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=900"
          alt="Professional chef cooking">

        <div>
          <span class="about-tag">Our Kitchen</span>
          <h2>Made With Passion, Served With Love</h2>

          <p>
            Our kitchen focuses on flavour, quality and consistency.
            We prepare every order with care so that you can enjoy
            a satisfying food experience.
          </p>

          <a href="#menu" class="about-btn">
            Order Your Favourite Food
            <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>

      </div>
    </div>

    <section class="about-cta">
      <h2>Ready To Taste Something Delicious?</h2>
      <p>Explore our menu and find your new favourite dish.</p>

      <a href="#menu">
        View Our Menu
        <i class="fa-solid fa-arrow-right"></i>
      </a>
    </section>

  </section>
  `;
}

export function initAbout() {
  // About page initialization
}


