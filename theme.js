document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const alertBox = document.getElementById("formFeedback");

  if (!form || !alertBox) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alertBox.className = "alert alert-danger mt-3";
      alertBox.textContent = "Please fill in your name, email, and message.";
      return;
    }

    alertBox.className = "alert alert-success mt-3";
    alertBox.textContent = `Thanks, ${name}! Your inquiry has been received.`;
    form.reset();
  });
});