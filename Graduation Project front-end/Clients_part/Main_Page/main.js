/* ==========================================================================
   Aqar Lens — Main dashboard behavior
- Live search filters the featured project cards
- Suggested chip fills the AI input
- "Ask AI" shows a placeholder reply (no backend yet)
- Apply Filters / Compare / View Details log their intent for wiring later
   ========================================================================== */

(function () {
  "use strict";

  // Update this to match your actual profile HTML path on disk.
  const PROFILE_URL = "../Profile_Page/profile.html";

  /* ------------------------------------------------------------------
         Live search — filters project cards by name or area
      ------------------------------------------------------------------ */
  const searchInput = document.getElementById("site-search");
  const cards = Array.from(document.querySelectorAll(".project-card"));
  const emptyMsg = document.getElementById("projects-empty");
  const countEl = document.getElementById("projects-count");

  function updateCount(visible) {
    countEl.textContent = visible + " of " + cards.length + " projects";
  }

  function filterCards() {
    const query = searchInput.value.trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const haystack = (
        card.dataset.name +
        " " +
        card.dataset.area
      ).toLowerCase();
      const match = haystack.includes(query);
      card.hidden = !match;
      if (match) visible++;
    });

    emptyMsg.hidden = visible > 0;
    updateCount(visible);
  }

  searchInput.addEventListener("input", filterCards);
  updateCount(cards.length);

  /* ------------------------------------------------------------------
         AI assistant
      ------------------------------------------------------------------ */
  const askForm = document.getElementById("ask-form");
  const askInput = document.getElementById("ask-input");
  const aiReply = document.getElementById("ai-reply");

  document.querySelectorAll(".chip--suggested").forEach((chip) => {
    chip.addEventListener("click", () => {
      askInput.value = chip.dataset.prompt;
      askInput.focus();
    });
  });

  askForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = askInput.value.trim();
    if (!question) {
      aiReply.textContent = "Please type a question first.";
      askInput.focus();
      return;
    }

    aiReply.textContent =
      "Thinking… (AI backend not connected yet — your question was: “" +
      question +
      "”)";

    console.log("Aqar Lens — AI question:", question);
  });

  /* ------------------------------------------------------------------
         Filters (demo state until the projects data source exists)
      ------------------------------------------------------------------ */
  document.getElementById("apply-filters").addEventListener("click", () => {
    const filters = {
      location: document.getElementById("f-location").value,
      price: document.getElementById("f-price").value,
      type: document.getElementById("f-type").value,
      beds: document.getElementById("f-beds").value,
      delivery: document.getElementById("f-delivery").value,
      roi: document.getElementById("f-roi").value,
    };
    console.log("Aqar Lens — filters applied:", filters);
    searchInput.value = filters.location;
    filterCards();
  });

  /* ------------------------------------------------------------------
         Compare — toggle selection per card
      ------------------------------------------------------------------ */
  const compared = new Set();

  document.querySelectorAll("[data-compare]").forEach((button) => {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      const name = button.dataset.compare;
      if (compared.has(name)) {
        compared.delete(name);
        button.setAttribute("aria-pressed", "false");
      } else {
        compared.add(name);
        button.setAttribute("aria-pressed", "true");
      }
      console.log("Aqar Lens — compare list:", Array.from(compared));
    });
  });

  /* ------------------------------------------------------------------
         Sell a Property — placeholder action
      ------------------------------------------------------------------ */
  document.getElementById("sell-btn").addEventListener("click", () => {
    console.log("Aqar Lens — open “Sell a Property” flow");
  });

  /* ------------------------------------------------------------------
         View Details — navigate to details page
      ------------------------------------------------------------------ */
  const projectsGrid = document.getElementById("projects-grid");
  if (projectsGrid) {
    projectsGrid.addEventListener("click", (event) => {
      const detailsBtn = event.target.closest("[data-project]");
      if (!detailsBtn) return;

      const projectSlug = detailsBtn.dataset.project;
      console.log("Aqar Lens — view details:", projectSlug);
      window.location.href = `../Product_Details_Page/project-details.html?project=${encodeURIComponent(projectSlug)}`;
    });
  }

  /* ------------------------------------------------------------------
         Topbar profile sync & navigation
      ------------------------------------------------------------------ */
  const profileBtn = document.getElementById("profile-btn");
  if (profileBtn) {
    profileBtn.addEventListener("click", () => {
      profileBtn.classList.add("is-navigating");
      window.location.href = PROFILE_URL;
    });
  }

  try {
    const saved = JSON.parse(localStorage.getItem("aqarlens_profile"));
    if (saved && saved.fullName) {
      const initials = saved.fullName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("");

      const userWrapper = document.querySelector(".topbar .user");
      const userName = document.querySelector(".topbar .user__name");

      if (profileBtn && initials) profileBtn.textContent = initials;
      if (userName) userName.textContent = saved.fullName;
      if (userWrapper) userWrapper.title = saved.fullName;
    }
  } catch {
    // Ignore malformed localStorage data
  }
})();
