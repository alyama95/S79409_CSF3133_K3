/* Coach Contact Button Logic */
const contactCoachBtn = document.getElementById("contact-coach-btn");
const coachContactInfo = document.getElementById("coach-contact-info");

contactCoachBtn.addEventListener("click", function () {
  coachContactInfo.textContent = "Email Coach Amirul: amirul.kampusfit@umt.edu.my";
});

/* Form Completion Progress Bar (25% per filled field) */
const trackedFields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-progress-bar");
const progressText = document.getElementById("form-progress-text");
const readyMsg = document.getElementById("form-ready-msg");

function updateFormProgress() {
  let filledCount = 0;

  trackedFields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";
  progressText.textContent = percentage + "%";

  if (percentage === 100) {
    readyMsg.textContent = "Ready to submit!";
  } else {
    readyMsg.textContent = "";
  }
}

trackedFields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

/* Membership Form Submission */
const membershipForm = document.getElementById("membership-form");
const submitConfirmation = document.getElementById("submit-confirmation");

membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const memberName = document.getElementById("full-name").value.trim();
  submitConfirmation.textContent = "Welcome to KampusFit, " + memberName + "! Your registration is recorded.";
  membershipForm.reset();
  updateFormProgress();
});