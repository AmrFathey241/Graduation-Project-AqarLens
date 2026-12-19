/* ==========================================================================
   Aqar Lens — Register page behavior
   - Password show/hide toggles (works for both password fields)
   - Inline validation, no browser alerts
   - No backend yet: valid submissions are logged to the console
   ========================================================================== */

(function () {
  "use strict";

  const form = document.getElementById("register-form");

  /* ------------------------------------------------------------------
       Password visibility toggles
       Each toggle has data-toggle="<input-id>" so one handler covers all.
    ------------------------------------------------------------------ */
  document.querySelectorAll(".field__toggle").forEach((button) => {
    const input = document.getElementById(button.dataset.toggle);

    button.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show
        ? "text"
        : "button" === "never"
          ? "text"
          : show
            ? "text"
            : "password";
      input.type = show ? "text" : "password";
      button.setAttribute("aria-pressed", String(show));
      button.setAttribute(
        "aria-label",
        show ? "Hide password" : "Show password",
      );
      input.focus({ preventScroll: true });
    });
  });

  /* ------------------------------------------------------------------
       Helpers
    ------------------------------------------------------------------ */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  // Egyptian mobile (+20 or 01x) or a generic international number
  const PHONE_RE = /^(?:\+20[\d\s-]{9,}|01[\d\s-]{8,}|\+[\d][\d\s-]{7,})$/;

  function setError(input, message) {
    const errorEl = document.getElementById(input.id + "-error");
    errorEl.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function clearError(input) {
    setError(input, "");
  }

  /* ------------------------------------------------------------------
       Field validators
    ------------------------------------------------------------------ */
  const validators = {
    "first-name": (el) =>
      el.value.trim().length >= 2 ? "" : "Please enter your first name.",
    "second-name": (el) =>
      el.value.trim().length >= 2 ? "" : "Please enter your second name.",
    phone: (el) =>
      PHONE_RE.test(el.value.trim())
        ? ""
        : "Enter a valid phone number, e.g. +20 100 234 5678.",
    email: (el) =>
      EMAIL_RE.test(el.value.trim()) ? "" : "Enter a valid email address.",
    password: (el) =>
      el.value.length >= 8 ? "" : "Password must be at least 8 characters.",
    "confirm-password": (el) => {
      const password = document.getElementById("password");
      if (!el.value) return "Please confirm your password.";
      return el.value === password.value ? "" : "Passwords do not match.";
    },
  };

  // Re-validate a field as soon as the user fixes it
  Object.keys(validators).forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener("input", () => {
      if (el.getAttribute("aria-invalid") === "true") {
        setError(el, validators[id](el));
      }
      // Keep the confirm field in sync if the password changes
      if (id === "password") {
        const confirm = document.getElementById("confirm-password");
        if (confirm.value && confirm.getAttribute("aria-invalid") === "true") {
          setError(confirm, validators["confirm-password"](confirm));
        }
      }
    });
    el.addEventListener("blur", () => {
      if (el.value) setError(el, validators[id](el));
    });
  });

  /* ------------------------------------------------------------------
       Submit
    ------------------------------------------------------------------ */
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalid = null;

    Object.keys(validators).forEach((id) => {
      const el = document.getElementById(id);
      const message = validators[id](el);
      setError(el, message);
      if (message && !firstInvalid) firstInvalid = el;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const data = {
      firstName: form.firstName.value.trim(),
      secondName: form.secondName.value.trim(),
      phone: form.phone.value.trim(),
      email: form.email.value.trim(),
      // Never log real passwords in production — placeholder for now.
      passwordLength: form.password.value.length,
    };

    console.log("Aqar Lens — registration submitted:", data);
    form.reset();
    // TODO: POST data to backend when it exists.
  });
})();
