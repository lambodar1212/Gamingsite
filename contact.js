

export function Contact() {
  return `
  <style>
    .contact-page {
      font-family: Arial, sans-serif;
      color: #292929;
    }

    .contact-hero {
      background: linear-gradient(#0009,#0009),
        url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400")
        center/cover;
      min-height: 250px;
      display: grid;
      place-items: center;
      text-align: center;
      color: white;
      padding: 40px 20px;
    }

    .contact-hero h1 {
      font-size: clamp(35px,6vw,50px);
      margin: 0 0 12px;
    }

    .contact-hero p {
      color: #eee;
    }

    .contact-container {
      max-width: 1150px;
      margin: auto;
      padding: 65px 20px;
    }

    .contact-title {
      text-align: center;
      margin-bottom: 40px;
    }

    .contact-title span {
      color: #e85d04;
      font-weight: bold;
      letter-spacing: 2px;
      font-size: 13px;
    }

    .contact-title h2 {
      font-size: 32px;
      margin: 12px 0;
    }

    .contact-title p {
      color: #777;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1.3fr;
      gap: 30px;
    }

    .contact-info {
      background: #fff7f0;
      padding: 30px;
      border-radius: 14px;
    }

    .contact-info h2 {
      margin-top: 0;
      font-size: 25px;
    }

    .contact-info > p {
      color: #777;
      line-height: 1.7;
    }

    .contact-item {
      display: flex;
      gap: 15px;
      margin-top: 28px;
      align-items: center;
    }

    .contact-item i {
      width: 48px;
      height: 48px;
      background: #e85d04;
      color: white;
      display: grid;
      place-items: center;
      border-radius: 10px;
      font-size: 19px;
      flex-shrink: 0;
    }

    .contact-item h4 {
      margin: 0 0 6px;
    }

    .contact-item p,
    .contact-item a {
      color: #777;
      margin: 0;
      font-size: 14px;
      text-decoration: none;
      overflow-wrap: anywhere;
    }

    .contact-form {
      padding: 30px;
      border: 1px solid #eee;
      border-radius: 14px;
      box-shadow: 0 5px 25px #00000008;
    }

    .contact-form h2 {
      margin-top: 0;
      font-size: 25px;
    }

    .contact-form label {
      display: block;
      margin: 18px 0 8px;
      font-weight: bold;
      font-size: 14px;
    }

    .contact-form input,
    .contact-form textarea {
      width: 100%;
      padding: 13px;
      border: 1px solid #ddd;
      border-radius: 7px;
      outline: none;
      font: inherit;
      box-sizing: border-box;
    }

    .contact-form input:focus,
    .contact-form textarea:focus {
      border-color: #e85d04;
    }

    .contact-form textarea {
      height: 130px;
      resize: vertical;
    }

    .contact-submit {
      width: 100%;
      border: none;
      background: #e85d04;
      color: white;
      padding: 15px;
      border-radius: 7px;
      margin-top: 20px;
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
    }

    .contact-submit:hover {
      background: #c94d00;
    }

    .contact-map {
      margin-top: 55px;
      border-radius: 14px;
      overflow: hidden;
      height: 330px;
    }

    .contact-map iframe {
      width: 100%;
      height: 100%;
      border: 0;
    }

    @media(max-width: 768px) {
      .contact-grid {
        grid-template-columns: 1fr;
      }

      .contact-container {
        padding: 45px 16px;
      }

      .contact-form,
      .contact-info {
        padding: 22px;
      }

      .contact-title h2 {
        font-size: 27px;
      }
    }
  </style>

  <section class="contact-page">

    <div class="contact-hero">
      <div>
        <h1>Contact Us</h1>
        <p>We Would Love To Hear From You!</p>
      </div>
    </div>

    <div class="contact-container">

      <div class="contact-title">
        <span>GET IN TOUCH</span>
        <h2>Let's Talk About Food</h2>
        <p>Have a question or want to place an order? Contact us.</p>
      </div>

      <div class="contact-grid">

        <div class="contact-info">
          <h2>Contact Information</h2>
          <p>
            Feel free to contact us for orders, reservations
            and any questions.
          </p>

          <div class="contact-item">
            <i class="fa-solid fa-phone"></i>
            <div>
              <h4>Phone Number</h4>
              <a href="tel:+910000000000">+91 00000 00000</a>
            </div>
          </div>

          <div class="contact-item">
            <i class="fa-solid fa-envelope"></i>
            <div>
              <h4>Email Address</h4>
              <a href="mailto:restaurant@example.com">
                restaurant@example.com
              </a>
            </div>
          </div>

          <div class="contact-item">
            <i class="fa-solid fa-location-dot"></i>
            <div>
              <h4>Our Location</h4>
              <p>Your Restaurant Address, India</p>
            </div>
          </div>

          <div class="contact-item">
            <i class="fa-solid fa-clock"></i>
            <div>
              <h4>Opening Hours</h4>
              <p>Monday - Sunday: 10 AM - 10 PM</p>
            </div>
          </div>
        </div>

        <form class="contact-form" id="contactForm">
          <h2>Send Us A Message</h2>

          <label for="contactName">Your Name</label>
          <input id="contactName" name="name"
            type="text" placeholder="Enter your name"
            maxlength="80" required>

          <label for="contactEmail">Email Address</label>
          <input id="contactEmail" name="email"
            type="email" placeholder="Enter your email"
            maxlength="120" required>

          <label for="contactPhone">Phone Number</label>
          <input id="contactPhone" name="phone"
            type="tel" placeholder="Enter your phone number"
            maxlength="15" required>

          <label for="contactMessage">Your Message</label>
          <textarea id="contactMessage" name="message"
            placeholder="Write your message..."
            maxlength="1000" required></textarea>

          <button type="submit" class="contact-submit">
            Send Message
            <i class="fa-solid fa-paper-plane"></i>
          </button>
        </form>

      </div>

      <div class="contact-map">
        <iframe
          src="https://maps.google.com/maps?q=India&t=&z=5&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          title="Restaurant location">
        </iframe>
      </div>

    </div>
  </section>
  `;
}

export function initContact() {
  const form = document.getElementById("contactForm");

  if (!form) return;

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const phone = form.elements.phone.value.trim();
    const message = form.elements.message.value.trim();

    if (!name || !email || !phone || !message) {
      alert("Please fill all fields.");
      return;
    }

    // Replace with the restaurant's WhatsApp number.
    const restaurantNumber = "91XXXXXXXXXX";

    const text = `Hello! I have a message for you.

Name: ${name}
Email: ${email}
Phone: ${phone}

Message:
${message}`;

    const whatsappURL =
      "https://wa.me/" + restaurantNumber +
      "?text=" + encodeURIComponent(text);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
}

