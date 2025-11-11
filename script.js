const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent form from reloading
  let valid = true;

  // Reset messages
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successMsg.textContent = "";

  // Validate Name
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Please enter your name.";
    valid = false;
  }

  // Validate Email
  const emailValue = emailInput.value.trim();
  if (emailValue === "") {
    emailError.textContent = "Please enter your email.";
    valid = false;
  } else if (!/\S+@\S+\.\S+/.test(emailValue)) {
    emailError.textContent = "Please enter a valid email.";
    valid = false;
  }

  // Validate Message
  if (messageInput.value.trim().length < 10) {
    messageError.textContent = "Message must be at least 10 characters.";
    valid = false;
  }

  // If all valid
  if (valid) {
    successMsg.textContent = "Message sent successfully!";
    form.reset();
  }
});