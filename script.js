const form = document.getElementById("email-form");
const emailInput = document.querySelector(".email-form input");
const errorIcon = document.getElementById("error-icon");
const errorMessage = document.getElementById("errorMessage");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop form submit refresh

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(emailInput.value)) {
    emailInput.classList.add("error");
    errorIcon.style.display = "block";
    errorMessage.style.display = "block";
  } else {
    emailInput.classList.remove("error");
    errorIcon.style.display = "none";
    errorMessage.style.display = "none";
    // you can handle success here
    console.log("Valid email:", emailInput.value);
  }
});
