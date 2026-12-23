document.addEventListener("DOMContentLoaded", () => {
  // Dynamic copyright year in footer
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Close mobile navbar collapse after tapping a link
  const navCollapseEl = document.getElementById("resortNav");
  const navLinks = document.querySelectorAll("#resortNav .nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const collapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        collapse.hide();
      }
    });
  });

  // Highlight active nav link based on section in view
  const sections = document.querySelectorAll("section[id], header[id]");
  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 140;
    let currentId = "home";
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });
    navLinks.forEach((a) => {
      const href = a.getAttribute("href") || "";
      a.classList.toggle("active", href === `#${currentId}`);
    });
  };
  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();

  // Pre-select room in enquiry form when clicking "Book" on a room card
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll("[data-room]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (roomSelect) {
        roomSelect.value = btn.getAttribute("data-room") || "";
        roomSelect.dispatchEvent(new Event("change"));
      }
    });
  });

  // Bootstrap 5 form validation + success alert
  const form = document.querySelector(".needs-validation");
  const alertPlaceholder = document.getElementById("formSuccessAlert");
  if (form && alertPlaceholder) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        alertPlaceholder.classList.add("d-none");
        return;
      }

      form.classList.add("was-validated");
      const guestName = document.getElementById("fullName").value.trim();
      const chosenRoom = roomSelect.value;
      alertPlaceholder.textContent = `Thank you, ${guestName}! Your enquiry for the ${chosenRoom} has been received.`;
      alertPlaceholder.classList.remove("d-none");
    });
  }
});