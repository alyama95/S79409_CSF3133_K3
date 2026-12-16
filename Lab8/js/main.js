// FutureTech Solutions - Interactive UI & Form Handling

document.addEventListener("DOMContentLoaded", () => {
	// Set current year in footer automatically
	const yearSpan = document.getElementById("currentYear");
	if (yearSpan) {
		yearSpan.textContent = new Date().getFullYear();
	}

	// Collapse mobile navbar automatically when a navigation link is clicked
	const navCollapseEl = document.getElementById("navbarContent");
	const navLinks = document.querySelectorAll("#mainNavbar .nav-link, #mainNavbar .btn");
	if (navCollapseEl && window.bootstrap) {
		const bsCollapse = new bootstrap.Collapse(navCollapseEl, { toggle: false });
		navLinks.forEach((link) => {
			link.addEventListener("click", () => {
				if (navCollapseEl.classList.contains("show")) {
					bsCollapse.hide();
				}
			});
		});
	}

	// Populate Service Deliverables modal and preselect service in contact form
	const serviceModal = document.getElementById("serviceModal");
	const serviceTopicSelect = document.getElementById("serviceTopic");
	let selectedServiceName = "";

	if (serviceModal) {
		serviceModal.addEventListener("show.bs.modal", (event) => {
			const button = event.relatedTarget;
			if (!button) {
				return;
			}
			selectedServiceName = button.getAttribute("data-service") || "Service Details";
			const deliverables = button.getAttribute("data-deliverables") || "";

			document.getElementById("serviceModalLabel").textContent = selectedServiceName;
			document.getElementById("serviceModalDeliverables").textContent = deliverables;
		});
	}

	const modalInquireBtn = document.getElementById("modalInquireBtn");
	if (modalInquireBtn && serviceTopicSelect) {
		modalInquireBtn.addEventListener("click", () => {
			if (selectedServiceName) {
				serviceTopicSelect.value = selectedServiceName;
			}
		});
	}

	// Validate and handle Contact Form submission
	const contactForm = document.getElementById("contactForm");
	const formFeedback = document.getElementById("formFeedback");

	if (contactForm && formFeedback) {
		contactForm.addEventListener("submit", (event) => {
			event.preventDefault();
			event.stopPropagation();

			if (!contactForm.checkValidity()) {
				contactForm.classList.add("was-validated");
				formFeedback.classList.add("d-none");
				return;
			}

			const name = document.getElementById("clientName").value.trim();
			const email = document.getElementById("clientEmail").value.trim();
			const topic = document.getElementById("serviceTopic").value;

		formFeedback.classList.remove("d-none");
		formFeedback.innerHTML = `<strong>Thank you, ${escapeHtml(name)}!
									</strong> Your inquiry regarding <strong>${escapeHtml(topic)}</strong> has been recorded.
									We'll follow up at <strong>${escapeHtml(email)}</strong> shortly.`;
		contactForm.reset();
		contactForm.classList.remove("was-validated");
		});
	}
});

// Helper to prevent XSS when echoing user input into status alert
function escapeHtml(str) {
	return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
