
import { Navbar, initNavbar } from "./navbar.js";
import { Home, initHome } from "./home.js";
import { Menu, initMenu } from "./menu.js";
import { Checkout, initCheckout } from "./checkout.js";
import { About, initAbout } from "./about.js";
import { Contact, initContact } from "./contact.js";
import { Booking, initBooking } from "./booking.js";
import { Footer, initFooter } from "./footer.js";
import { Gallery, initGallery } from "./gallery.js";
document.getElementById("footer").innerHTML = Footer();

initFooter();
const root = document.getElementById("navbar");
const content = document.getElementById("app-content");

function showPage(page) {
  root.innerHTML = Navbar(page);

  switch (page) {
    case "menu":
      content.innerHTML = Menu();
      initMenu();
      break;
 case "booking":
  content.innerHTML = Booking();
  initBooking();
  break;
case "gallery":
  content.innerHTML = Gallery();
  initGallery();
  break;
    case "checkout":
      content.innerHTML = Checkout();
      initCheckout();
      window.scrollTo(0, 0);
  
      break;
   case "about":
      content.innerHTML = About();
      initAbout();
      break;
  case "contact":
  content.innerHTML = Contact();
  initContact();
  break;
    default:
      content.innerHTML = Home();
      initHome();
  }

  initNavbar();
}

function navigate() {
  const page = location.hash.slice(1) || "home";
  showPage(page);
}

document.addEventListener("click", event => {
  const link = event.target.closest(".food-links a");
  if (!link) return;

  const page = link.getAttribute("href")?.slice(1);

  if (["home", "menu", "checkout"].includes(page)) {
    event.preventDefault();
    history.pushState(null, "", "#" + page);
    showPage(page);
  }
});

window.addEventListener("popstate", navigate);
window.addEventListener("hashchange", navigate);
showPage(location.hash.slice(1) || "home");
