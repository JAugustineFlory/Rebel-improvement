const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
const bookingDialog = document.querySelector(".booking-dialog");
const classSelect = document.querySelector("#booking-class");
const bookingForm = document.querySelector(".booking-form");
const confirmation = document.querySelector(".form-confirmation");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});

document.querySelectorAll("[data-book]").forEach((button) => {
  button.addEventListener("click", () => {
    classSelect.value = button.dataset.book;
    confirmation.hidden = true;
    bookingForm.hidden = false;
    bookingDialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => {
  bookingDialog.close();
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  bookingForm.hidden = true;
  confirmation.hidden = false;
});

bookingDialog.addEventListener("click", (event) => {
  if (event.target === bookingDialog) {
    bookingDialog.close();
  }
});
