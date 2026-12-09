

export function Booking() {
  return `
  <style>
    .booking-page {
      font-family: Arial, sans-serif;
      color: #292929;
    }

    .booking-hero {
      min-height: 240px;
      background: linear-gradient(#0009,#0009),
        url("https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400")
        center/cover;
      display: grid;
      place-items: center;
      text-align: center;
      color: white;
      padding: 35px 20px;
    }

    .booking-hero h1 {
      font-size: clamp(34px,6vw,50px);
      margin: 0 0 10px;
    }

    .booking-hero p {
      color: #eee;
    }

    .booking-container {
      max-width: 1050px;
      margin: auto;
      padding: 65px 20px;
    }

    .booking-card {
      display: grid;
      grid-template-columns: 1fr 1.3fr;
      background: white;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 8px 35px #00000012;
    }

    .booking-info {
      background: #e85d04;
      color: white;
      padding: 40px 30px;
    }

    .booking-info h2 {
      font-size: 30px;
      margin-top: 0;
    }

    .booking-info p {
      line-height: 1.8;
      color: #fff0e5;
    }

    .booking-info-item {
      display: flex;
      gap: 14px;
      align-items: center;
      margin-top: 28px;
    }

    .booking-info-item i {
      font-size: 21px;
      width: 25px;
    }

    .booking-info-item strong {
      display: block;
      margin-bottom: 5px;
    }

    .booking-info-item span {
      font-size: 14px;
      color: #fff0e5;
    }

    .booking-form {
      padding: 40px 35px;
    }

    .booking-form h2 {
      margin: 0 0 8px;
      font-size: 27px;
    }

    .booking-form > p {
      color: #777;
      margin-bottom: 25px;
    }

    .booking-fields {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 18px;
    }

    .booking-field.full {
      grid-column: 1 / -1;
    }

    .booking-field label {
      display: block;
      font-size: 14px;
      font-weight: bold;
      margin-bottom: 8px;
    }

    .booking-field input,
    .booking-field select,
    .booking-field textarea {
      width: 100%;
      box-sizing: border-box;
      padding: 13px;
      border: 1px solid #ddd;
      border-radius: 7px;
      font: inherit;
      outline: none;
      background: white;
    }

    .booking-field input:focus,
    .booking-field select:focus,
    .booking-field textarea:focus {
      border-color: #e85d04;
    }

    .booking-field textarea {
      height: 90px;
      resize: vertical;
    }

    .booking-submit {
      width: 100%;
      border: 0;
      padding: 15px;
      background: #e85d04;
      color: white;
      font-size: 16px;
      font-weight: bold;
      border-radius: 7px;
      margin-top: 22px;
      cursor: pointer;
    }

    .booking-submit:hover {
      background: #c94d00;
    }

    .booking-note {
      font-size: 12px;
      color: #777;
      line-height: 1.6;
      margin-top: 15px;
    }

    @media(max-width: 750px) {
      .booking-card {
        grid-template-columns: 1fr;
      }

      .booking-info {
        padding: 30px 24px;
      }

      .booking-form {
        padding: 30px 20px;
      }

      .booking-fields {
        grid-template-columns: 1fr;
      }

      .booking-field.full {
        grid-column: auto;
      }
    }
  </style>

  <section class="booking-page">

    <div class="booking-hero">
      <div>
        <h1>Book Your Table</h1>
        <p>Reserve Your Seat And Enjoy Delicious Food</p>
      </div>
    </div>

    <div class="booking-container">

      <div class="booking-card">

        <div class="booking-info">
          <h2>Make A Reservation</h2>
          <p>
            Plan your special moments with us.
            Reserve your table in advance for a wonderful dining experience.
          </p>

          <div class="booking-info-item">
            <i class="fa-solid fa-clock"></i>
            <div>
              <strong>Opening Hours</strong>
              <span>Everyday: 10 AM - 10 PM</span>
            </div>
          </div>

          <div class="booking-info-item">
            <i class="fa-solid fa-phone"></i>
            <div>
              <strong>Call Us</strong>
              <span>+91 00000 00000</span>
            </div>
          </div>

          <div class="booking-info-item">
            <i class="fa-solid fa-location-dot"></i>
            <div>
              <strong>Location</strong>
              <span>Your Restaurant Address</span>
            </div>
          </div>
        </div>

        <form class="booking-form" id="bookingForm">

          <h2>Reservation Details</h2>
          <p>Fill in the details to request your table.</p>

          <div class="booking-fields">

            <div class="booking-field">
              <label for="bookingName">Full Name</label>
              <input type="text" id="bookingName"
                name="name" placeholder="Your name"
                maxlength="80" required>
            </div>

            <div class="booking-field">
              <label for="bookingPhone">Phone Number</label>
              <input type="tel" id="bookingPhone"
                name="phone" placeholder="10 digit mobile"
                pattern="[6-9][0-9]{9}" maxlength="10" required>
            </div>

            <div class="booking-field">
              <label for="bookingDate">Booking Date</label>
              <input type="date" id="bookingDate"
                name="date" required>
            </div>

            <div class="booking-field">
              <label for="bookingTime">Booking Time</label>
              <select id="bookingTime" name="time" required>
                <option value="">Select time</option>
                <option>10:00 AM</option>
                <option>11:00 AM</option>
                <option>12:00 PM</option>
                <option>01:00 PM</option>
                <option>02:00 PM</option>
                <option>03:00 PM</option>
                <option>04:00 PM</option>
                <option>05:00 PM</option>
                <option>06:00 PM</option>
                <option>07:00 PM</option>
                <option>08:00 PM</option>
                <option>09:00 PM</option>
              </select>
            </div>

            <div class="booking-field">
              <label for="bookingGuests">Number Of Guests</label>
              <select id="bookingGuests" name="guests" required>
                <option value="">Select guests</option>
                <option value="1">1 Person</option>
                <option value="2">2 Persons</option>
                <option value="3">3 Persons</option>
                <option value="4">4 Persons</option>
                <option value="5">5 Persons</option>
                <option value="6">6 Persons</option>
                <option value="7">7 Persons</option>
                <option value="8">8 Persons</option>
                <option value="9">9 Persons</option>
                <option value="10">10 Persons</option>
              </select>
            </div>

            <div class="booking-field">
              <label for="bookingType">Occasion</label>
              <select id="bookingType" name="occasion">
                <option value="Regular Dining">Regular Dining</option>
                <option value="Birthday">Birthday</option>
                <option value="Anniversary">Anniversary</option>
                <option value="Business Meeting">Business Meeting</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div class="booking-field full">
              <label for="bookingMessage">Special Request</label>
              <textarea id="bookingMessage"
                name="message"
                maxlength="500"
                placeholder="Any special request? (Optional)"></textarea>
            </div>

          </div>

          <button type="submit" class="booking-submit">
            <i class="fa-solid fa-calendar-check"></i>
            Request Booking
          </button>

          <p class="booking-note">
            Your reservation is only a request.
            The restaurant must confirm availability before
            your table is considered booked.
          </p>

        </form>
      </div>
    </div>
  </section>
  `;
}

export function initBooking() {
  const form = document.getElementById("bookingForm");
  if (!form) return;

  const dateInput = form.elements.date;

  const today = new Date();
  const localDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  dateInput.min = localDate;

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.trim();
    const date = form.elements.date.value;
    const time = form.elements.time.value;
    const guests = form.elements.guests.value;
    const occasion = form.elements.occasion.value;
    const message = form.elements.message.value.trim();

    // Replace with actual restaurant WhatsApp number.
    const restaurantNumber = "91XXXXXXXXXX";

    const bookingMessage = `Hello! I want to request a table reservation.

Name: ${name}
Phone: ${phone}
Date: ${date}
Time: ${time}
Guests: ${guests}
Occasion: ${occasion}
Special Request: ${message || "None"}

Please confirm availability.`;

    const url = "https://wa.me/" + restaurantNumber +
      "?text=" + encodeURIComponent(bookingMessage);

    window.open(url, "_blank", "noopener,noreferrer");
  });
}

