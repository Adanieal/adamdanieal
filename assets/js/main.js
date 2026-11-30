/* Adam Danieal — portfolio interactions */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");

  /* Mobile navigation */
  function closeNav() {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
      nav.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("nav-open", !isOpen);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) closeNav();
    });
  }

  /* Header elevation on scroll */
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Current year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* Copy email to clipboard */
  var copyBtn = document.querySelector("[data-copy-email]");
  if (copyBtn && navigator.clipboard) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-copy-email");
      var label = copyBtn.querySelector("span");
      var original = label ? label.textContent : "";
      navigator.clipboard
        .writeText(email)
        .then(function () {
          if (!label) return;
          label.textContent = "Copied";
          setTimeout(function () {
            label.textContent = original;
          }, 1800);
        })
        .catch(function () {
          if (!label) return;
          var emailLink = document.querySelector('.contact-value a[href^="mailto:"]');
          if (emailLink && window.getSelection) {
            var range = document.createRange();
            range.selectNodeContents(emailLink);
            var selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
          }
          label.textContent = "Press Ctrl+C";
        });
    });
  }

  /* Recommendation form — composes an email from the submitted fields */
  var recForm = document.getElementById("recommendation-form");
  if (recForm) {
    recForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!recForm.checkValidity()) {
        recForm.reportValidity();
        return;
      }

      var name = recForm.elements["rec-name"].value.trim();
      var role = recForm.elements["rec-role"].value.trim();
      var email = recForm.elements["rec-email"].value.trim();
      var message = recForm.elements["rec-message"].value.trim();
      var status = document.getElementById("recommendation-status");

      var subject = "Recommendation for Adam Danieal" + (name ? " — " + name : "");
      var lines = ["Name: " + name];
      if (role) lines.push("Role / company: " + role);
      if (email) lines.push("Email: " + email);
      lines.push("", message);

      var href =
        "mailto:adamdanieal2000@gmail.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(lines.join("\n"));

      window.location.href = href;
      if (status) {
        status.textContent = "Opening your email app — press send there to deliver it.";
      }
    });
  }
})();
