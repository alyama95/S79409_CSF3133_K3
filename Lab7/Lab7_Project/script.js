document.addEventListener("DOMContentLoaded", function () {
  /* 2. Study Form Feedback */
  const studyForm = document.getElementById("study-form");
  const formFeedback = document.getElementById("form-feedback");

  if (studyForm) {
    studyForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const emailInput = document.getElementById("email").value.trim();
      formFeedback.textContent = "Welcome to the study log, " + emailInput + ".";
      studyForm.reset();
    });
  }

  /* 4. Automatic Slideshow */
  let slideIndex = 0;

  function showSlides() {
    const slides = document.getElementsByClassName("slide");
    if (slides.length === 0) return;

    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
      slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3500);
  }

  showSlides();

  /* 5. Mentor Contact Button */
  const contactBtn = document.getElementById("contact-mentor-btn");
  const contactMsg = document.getElementById("contact-msg");

  if (contactBtn && contactMsg) {
    contactBtn.addEventListener("click", function () {
      contactMsg.textContent = "Study circle inquiries: reflections@an-nasr-study.example";
    });
  }

  /* 6. Progress Bar with Increase & Reset */
  const progressBar = document.getElementById("progress-bar");
  const progressLabel = document.getElementById("progress-label");
  const increaseButton = document.getElementById("increase-progress");
  const resetButton = document.getElementById("reset-progress");

  let progress = 0;

  function updateProgressUI() {
    progressBar.style.width = progress + "%";
    progressLabel.textContent = progress + "% Completed";
  }

  if (increaseButton && progressBar) {
    increaseButton.addEventListener("click", function () {
      if (progress < 100) {
        progress += 10;
        updateProgressUI();
      } else {
        alert("Mashallah! Surah An-Nasr study checklist is 100% complete.");
      }
    });
  }

  if (resetButton && progressBar) {
    resetButton.addEventListener("click", function () {
      progress = 0;
      updateProgressUI();
    });
  }

  /* 7. Collapsible Sections (Independent Toggling) */
  const collapsibles = document.querySelectorAll(".collapsible");

  collapsibles.forEach(function (button) {
    button.addEventListener("click", function () {
      const content = this.nextElementSibling;
      if (!content) return;

      if (content.style.display === "block") {
        content.style.display = "none";
      } else {
        content.style.display = "block";
      }
    });
  });
});