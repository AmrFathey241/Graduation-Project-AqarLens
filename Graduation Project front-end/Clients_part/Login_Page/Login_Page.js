/* ==========================================================================
   Aqar Lens — login
   Visibility toggle and client-side checks only. No backend yet.
   ========================================================================== */

(function () {
  var form = document.getElementById("login-form");
  var emailInput = document.getElementById("email");
  var passwordInput = document.getElementById("password");
  var rememberInput = document.getElementById("remember");
  var emailError = document.getElementById("email-error");
  var passwordError = document.getElementById("password-error");
  var toggleButton = document.getElementById("toggle-password");

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(input, errorEl, message) {
    errorEl.textContent = message;
    if (message) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
  }

  function validateEmail() {
    var value = emailInput.value.trim();
    if (!emailPattern.test(value)) {
      setError(emailInput, emailError, "Enter a valid email address.");
      return false;
    }
    setError(emailInput, emailError, "");
    return true;
  }

  function validatePassword() {
    if (passwordInput.value.length === 0) {
      setError(passwordInput, passwordError, "Enter your password.");
      return false;
    }
    setError(passwordInput, passwordError, "");
    return true;
  }

  if (toggleButton) {
    toggleButton.addEventListener("click", function () {
      var willShow = passwordInput.type === "password";
      passwordInput.type = willShow ? "text" : "password";
      toggleButton.setAttribute("aria-pressed", willShow ? "true" : "false");
      toggleButton.setAttribute(
        "aria-label",
        willShow ? "Hide password" : "Show password",
      );
    });
  }

  emailInput.addEventListener("input", function () {
    if (emailError.textContent) {
      validateEmail();
    }
  });

  passwordInput.addEventListener("input", function () {
    if (passwordError.textContent) {
      validatePassword();
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var emailOk = validateEmail();
    var passwordOk = validatePassword();

    if (!emailOk || !passwordOk) {
      (emailOk ? passwordInput : emailInput).focus();
      return;
    }

    var emailValue = emailInput.value.trim();

    if (rememberInput && rememberInput.checked) {
      localStorage.setItem(
        "aqarlens_auth",
        JSON.stringify({ email: emailValue, loggedIn: true }),
      );
    }

    /* Temporary stand-in until the API exists. */
    window.location.href = "../Main_Page/main_page.html";
  });
})();
