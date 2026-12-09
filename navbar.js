

const navLinks = [
  { id: "home", label: "Home", icon: "fa-house" },
  { id: "menu", label: "Menu", icon: "fa-utensils" },
  { id: "about", label: "About", icon: "fa-circle-info" },
  { id: "gallery", label: "Gallery", icon: "fa-images" },
  { id: "contact", label: "Contact", icon: "fa-phone" }
];

export function Navbar(active = "home") {
  return `
    <style>
      * {
        box-sizing: border-box;
      }

      .food-navbar {
        width: 100%;
        background: #ffffff;
        padding: 15px 6%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        position: sticky;
        top: 0;
        z-index: 1000;
        box-shadow: 0 2px 15px rgba(0,0,0,0.06);
      }

      .food-logo {
        font-size: 25px;
        font-weight: 800;
        color: #e85d04;
        text-decoration: none;
      }

      .food-logo span {
        color: #222;
      }

      .food-links {
        display: flex;
        align-items: center;
        gap: 28px;
      }

      .food-links a {
        text-decoration: none;
        color: #444;
        font-size: 14px;
        font-weight: 600;
        transition: .3s;
      }

      .food-links a:hover,
      .food-links a.active {
        color: #e85d04;
      }

      .food-book-btn {
        background: #e85d04;
        color: white !important;
        padding: 12px 20px;
        border-radius: 7px;
      }

      .food-book-btn:hover {
        background: #c94b00;
      }

      .food-toggle {
        display: none;
        border: none;
        background: transparent;
        font-size: 24px;
        color: #222;
        cursor: pointer;
      }

      @media(max-width: 768px) {
        .food-navbar {
          padding: 14px 5%;
        }

        .food-toggle {
          display: block;
        }

        .food-links {
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          background: white;
          display: none;
          flex-direction: column;
          align-items: stretch;
          gap: 0;
          padding: 10px 5% 20px;
          box-shadow: 0 10px 15px rgba(0,0,0,.08);
        }

        .food-links.show {
          display: flex;
        }

        .food-links a {
          padding: 15px 10px;
          border-bottom: 1px solid #eee;
        }

        .food-book-btn {
          margin-top: 10px;
          text-align: center;
        }
      }
    </style>

    <nav class="food-navbar">

      <a href="#home" class="food-logo">
        <i class="fa-solid fa-burger"></i>
        Foodie<span>Hub</span>
      </a>

      <button class="food-toggle" id="foodToggle">
        <i class="fa-solid fa-bars"></i>
      </button>

      <div class="food-links" id="foodLinks">
        ${navLinks.map(link => `
          <a href="#${link.id}"
             class="${active === link.id ? "active" : ""}">
            <i class="fa-solid ${link.icon}"></i>
            ${link.label}
          </a>
        `).join("")}

        <a href="#booking" class="food-book-btn">
          <i class="fa-solid fa-calendar-check"></i>
          Book Table
        </a>
      </div>

    </nav>
  `;
}

export function initNavbar() {
  const toggle = document.getElementById("foodToggle");
  const links = document.getElementById("foodLinks");

  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    links.classList.toggle("show");

    toggle.innerHTML = links.classList.contains("show")
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  links.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      links.classList.remove("show");
      toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
}

