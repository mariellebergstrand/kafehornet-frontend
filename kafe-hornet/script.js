console.log("det går bra nu");

const menuToggle = document.querySelector("#menu-toggle");

const mainNav = document.querySelector("#main-nav");

menuToggle.addEventListener("click", function () {
  mainNav.classList.toggle("open");
  console.log("knappen klickad");
});

mainNav.classList.toggle("open");

const bookingForm = document.querySelector("booking-form");
