// Meniu mobil. Fără JavaScript, linkurile rămân vizibile.
const menuButton = document.querySelector(".menu-toggle");
const menu = document.getElementById("navigation");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("is-open", open);
}

menuButton.hidden = false;
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  setMenu(open);
  if (open) menu.querySelector("a").focus({ preventScroll: true });
});

document.addEventListener("click", (event) => {
  if (menu.classList.contains("is-open") && !menuButton.contains(event.target)) {
    setMenu(false);
  }
});

menu.addEventListener("focusout", (event) => {
  if (!menu.contains(event.relatedTarget) && event.relatedTarget !== menuButton) {
    setMenu(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    setMenu(false);
    menuButton.focus();
  }
});

// Pe mobil, închiderea fotografiei anterioare poate împinge noul titlu deasupra ecranului.
document.querySelector(".story-list").addEventListener("change", (event) => {
  const story = event.target.closest(".story");
  if (story.getBoundingClientRect().top < 0) story.scrollIntoView({ block: "start" });
});

// Bilet demonstrativ. Totul se întâmplă în pagină, fără stocare sau cereri de rețea.
const form = document.getElementById("booking-form");
const ticket = document.getElementById("demo-ticket");
const guest = document.getElementById("guest");
const places = document.getElementById("places");
const total = document.getElementById("total");

function updateTotal() {
  const cost = Number(places.value) * Number(form.dataset.price);
  total.value = cost + " " + form.dataset.currency;
}

form.hidden = false;
places.addEventListener("change", updateTotal);
window.addEventListener("pageshow", updateTotal);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  updateTotal();
  document.getElementById("ticket-name").textContent = guest.value.trim();
  document.getElementById("ticket-count").textContent = places.value;
  document.getElementById("ticket-price").textContent = total.value;
  form.hidden = true;
  ticket.hidden = false;
  ticket.focus();
});

document.getElementById("restart").addEventListener("click", () => {
  ticket.hidden = true;
  form.hidden = false;
  guest.focus();
});

document.getElementById("print").addEventListener("click", () => window.print());
