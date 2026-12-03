console.log("det går bra nu");

const menuToggle = document.querySelector("#menu-toggle");

const mainNav = document.querySelector("#main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", function () {
    mainNav.classList.toggle("open");

    const isOpen = mainNav.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  //Formulärkontroll booking.html
  const bookingForm = document.querySelector("#booking-form");
  const confirmationBox = document.querySelector("#form-feedback");

  if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault(); //hindrar sidan från att laddas om.

      let formIsValid = true;

      //kontrollera namn
      const nameInput = document.querySelector("#name");
      const nameError = document.querySelector("#name-error");

      if (nameInput.value.trim() === "") {
        nameInput.classList.add("input-error");
        nameError.classList.remove("hidden");
        formIsValid = false;
      } else {
        nameInput.classList.remove("input-error");
        nameError.classList.add("hidden");
      }

      // kontrollera Epost
      const emailInput = document.querySelector("#email");
      const emailError = document.querySelector("#email-error");

      if (emailInput.value.includes("@")) {
        emailError.classList.add("hidden");
        emailInput.classList.remove("input-error");
      } else {
        emailError.classList.remove("hidden");
        emailInput.classList.add("input-error");
        formIsValid = false;
      }

      //kontrollera datum
      const dateInput = document.querySelector("#date");
      const dateError = document.querySelector("#date-error");

      if (dateInput.value === "") {
        dateError.classList.remove("hidden");
        dateInput.classList.add("input-error");

        formIsValid = false;
      } else {
        dateError.classList.add("hidden");
        dateInput.classList.remove("input-error");
      }

      // kontrollera antal personer
      const guestsInput = document.querySelector("#guests");
      const guestsError = document.querySelector("#guests-error");

      if (
        guestsInput.value === "" ||
        guestsInput.value < 1 ||
        guestsInput.value > 8
      ) {
        guestsError.classList.remove("hidden");
        guestsInput.classList.add("input-error");

        formIsValid = false;
      } else {
        guestsError.classList.add("hidden");
        guestsInput.classList.remove("input-error");
      }

      //om allt är rätt ifyllt
      const timeInput = document.querySelector("#time");

      if (formIsValid) {
        bookingForm.classList.add("hidden");
        confirmationBox.classList.remove("hidden");
        confirmationBox.textContent =
          "Tack ," +
          nameInput.value.trim() +
          ". Vi har tagit emot din bokning för " +
          guestsInput.value +
          " personer den " +
          dateInput.value +
          " kl " +
          timeInput.value +
          ". Du får en bekräftelse på " +
          emailInput.value.trim() +
          ".";
      }
    });
  }
}
