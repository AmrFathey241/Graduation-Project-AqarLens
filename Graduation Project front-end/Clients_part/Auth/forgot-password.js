(() => {
  const form = document.getElementById("forgot-form");
  const emailInput = document.getElementById("reset-email");
  const feedback = document.getElementById("auth-feedback");
  const submitBtn = document.getElementById("send-reset-btn");

  const stepRequest = document.getElementById("step-request");
  const stepSent = document.getElementById("step-sent");
  const sentEmailDisplay = document.getElementById("sent-email-display");
  const resendBtn = document.getElementById("resend-btn");
  const changeEmailBtn = document.getElementById("change-email-btn");
  const resendFeedback = document.getElementById("resend-feedback");

  const COOLDOWN_SECONDS = 30;
  let cooldownTimer = null;
  let currentEmail = "";

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const startResendCooldown = () => {
    if (!resendBtn || !resendFeedback) return;
    clearInterval(cooldownTimer);

    let remaining = COOLDOWN_SECONDS;
    resendBtn.disabled = true;
    resendBtn.textContent = `Resend (${remaining}s)`;

    cooldownTimer = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        clearInterval(cooldownTimer);
        resendBtn.disabled = false;
        resendBtn.textContent = "Resend Link";
      } else {
        resendBtn.textContent = `Resend (${remaining}s)`;
      }
    }, 1000);
  };

  const showSentState = (email) => {
    currentEmail = email;
    if (sentEmailDisplay) sentEmailDisplay.textContent = email;
    if (stepRequest) stepRequest.hidden = true;
    if (stepSent) stepSent.hidden = false;
    if (resendFeedback) {
      resendFeedback.textContent = "";
      resendFeedback.classList.remove("auth-feedback--ok");
    }
    startResendCooldown();
  };

  if (form && emailInput && feedback) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const email = emailInput.value.trim();

      feedback.classList.remove("auth-feedback--ok");
      if (!email) {
        feedback.textContent = "Please enter your email address.";
        emailInput.focus();
        return;
      }

      if (!isValidEmail(email)) {
        feedback.textContent = "Please enter a valid email address.";
        emailInput.focus();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      // Replace this block with your real API call, e.g.:
      // await fetch("/api/auth/forgot-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      await new Promise((resolve) => setTimeout(resolve, 450));

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Reset Link";
      }

      feedback.textContent = "";
      showSentState(email);
    });
  }

  if (resendBtn) {
    resendBtn.addEventListener("click", async () => {
      if (!currentEmail || resendBtn.disabled) return;
      resendBtn.disabled = true;
      resendBtn.textContent = "Sending...";

      await new Promise((resolve) => setTimeout(resolve, 400));

      if (resendFeedback) {
        resendFeedback.textContent = `A new reset link was sent to ${currentEmail}.`;
        resendFeedback.classList.add("auth-feedback--ok");
      }
      startResendCooldown();
    });
  }

  if (changeEmailBtn) {
    changeEmailBtn.addEventListener("click", () => {
      clearInterval(cooldownTimer);
      if (stepSent) stepSent.hidden = true;
      if (stepRequest) stepRequest.hidden = false;
      if (resendBtn) {
        resendBtn.disabled = false;
        resendBtn.textContent = "Resend Link";
      }
      emailInput?.focus();
    });
  }
})();
