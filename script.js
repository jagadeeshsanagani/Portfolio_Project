// script.js — minimal interactivity and form validation

// set current year
document.getElementById("year").textContent = new Date().getFullYear();

// Project modal opener
function openProjectModal(button) {
  const data = button.getAttribute("data-project");
  if (!data) return;
  const obj = JSON.parse(data);
  document.getElementById("projectModalTitle").textContent =
    obj.title || "Project";
  document.getElementById("projectModalDesc").textContent = obj.desc || "";
  const link = document.getElementById("projectModalLink");
  link.href = obj.link || "#";
  const modal = new bootstrap.Modal(document.getElementById("projectModal"));
  modal.show();
}

// simple contact form validation and faux submit
(function () {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    // basic HTML5 validation
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      status.innerHTML =
        '<div class="text-danger small mt-2">Please fix the highlighted fields.</div>';
      return;
    }

    // mimic sending
    status.innerHTML =
      '<div class="text-info small mt-2">Sending message…</div>';
    setTimeout(() => {
      status.innerHTML =
        '<div class="text-success small mt-2">Thanks — your message was sent (demo only).</div>';
      form.reset();
      form.classList.remove("was-validated");
    }, 900);
  });
})();

// smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
