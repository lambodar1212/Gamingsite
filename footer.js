

export function Footer() {
  return `
    <style>
      .site-footer {
        background: #171717;
        color: white;
        padding: 40px 20px 15px;
        font-family: Arial, sans-serif;
      }

      .footer-container {
        max-width: 1100px;
        margin: auto;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 30px;
      }

      .footer-about h2 {
        font-size: 25px;
        margin-bottom: 12px;
      }

      .footer-about span {
        color: #f59e0b;
      }

      .site-footer h3 {
        margin-bottom: 15px;
      }

      .site-footer p {
        color: #bbb;
        line-height: 1.7;
        font-size: 14px;
      }

      .footer-links a {
        display: block;
        color: #bbb;
        text-decoration: none;
        margin: 10px 0;
        font-size: 14px;
      }

      .footer-links a:hover {
        color: #f59e0b;
      }

      .footer-bottom {
        border-top: 1px solid #444;
        margin-top: 30px;
        padding-top: 18px;
        text-align: center;
      }

      @media(max-width: 650px) {
        .footer-container {
          grid-template-columns: 1fr;
          gap: 20px;
        }
      }
    </style>

    <footer class="site-footer">
      <div class="footer-container">

        <div class="footer-about">
          <h2>🍽️ Food<span>Zone</span></h2>
          <p>
            Delicious food, fresh ingredients
            and unforgettable taste.
          </p>
        </div>

        <div class="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#menu">Our Menu</a>
          <a href="#checkout">Checkout</a>
          <a href="#contact">Contact</a>
        </div>

        <div class="footer-contact">
          <h3>Contact Us</h3>
          <p>📍 Odisha, India</p>
          <p>📞 +91 9876543210</p>
          <p>✉️ food@example.com</p>
        </div>

      </div>

      <div class="footer-bottom">
        <p>
          © ${new Date().getFullYear()} FoodZone.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  `;
}

export function initFooter() {
  console.log("Footer initialized");
}

