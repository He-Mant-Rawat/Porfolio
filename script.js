/*
  script.js
  Simple interactive behaviors for the portfolio page.
*/

// Toggle mobile navigation menu.
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav");

menuToggle?.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  navMenu.classList.toggle("nav--open");
});

// Close mobile nav when a link is clicked
navMenu?.addEventListener("click", (event) => {
  const target = event.target;
  if (target instanceof HTMLAnchorElement) {
    navMenu.classList.remove("nav--open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }
});

// Simple contact form handler that displays a message and resets after submit.
const contactForm = document.getElementById("contactForm");
const contactNotice = document.getElementById("contactNotice");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  // Validate inputs quickly (browser already handles required fields).
  const formData = new FormData(contactForm);
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const message = formData.get("message")?.toString().trim();

  if (!name || !email || !message) {
    contactNotice.textContent = "Please fill out all fields before sending.";
    contactNotice.classList.add("is-error");
    return;
  }

  contactNotice.textContent = "Thanks! Your message has been received. I'll be in touch soon.";
  contactNotice.classList.remove("is-error");
  contactForm.reset();

  // Optional: clear notice after a few seconds
  setTimeout(() => {
    contactNotice.textContent = "";
  }, 7000);
});

// Update the footer year automatically.
const yearElement = document.getElementById("currentYear");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
