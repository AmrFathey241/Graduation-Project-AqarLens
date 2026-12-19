(() => {
  const PROFILE_KEY = "aqarlens_profile";
  const FAVORITES_KEY = "aqarlens_favorites";
  const AUTH_KEY = "aqarlens_auth";

  const form = document.getElementById("profile-form");
  const statusEl = document.getElementById("profile-status");
  const signOutBtn = document.getElementById("sign-out-btn");

  const fullNameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const cityInput = document.getElementById("city");
  const budgetInput = document.getElementById("budget");
  const horizonInput = document.getElementById("horizon");

  const prefRoi = document.getElementById("pref-roi");
  const prefLaunches = document.getElementById("pref-launches");
  const prefBroker = document.getElementById("pref-broker");
  const areaChips = [...document.querySelectorAll("#area-chips .chip")];

  const getInitials = (name) => {
    const parts = String(name || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!parts.length) return "OH";
    return parts
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join("");
  };

  const loadFavoritesCount = () => {
    try {
      const list = JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
      return Array.isArray(list) ? list.length : 0;
    } catch {
      return 0;
    }
  };

  const renderHeaderAndKpis = (data) => {
    const initials = getInitials(data.fullName);

    const topbarAvatar = document.getElementById("topbar-avatar");
    const topbarName = document.getElementById("topbar-name");
    const topbarUser = document.getElementById("topbar-user");
    const profileAvatar = document.getElementById("profile-avatar");
    const profileHeading = document.getElementById("profile-heading");
    const profileCity = document.getElementById("profile-city");

    if (topbarAvatar) topbarAvatar.textContent = initials;
    if (topbarName) topbarName.textContent = data.fullName;
    if (topbarUser) topbarUser.title = data.fullName;
    if (profileAvatar) profileAvatar.textContent = initials;
    if (profileHeading) profileHeading.textContent = data.fullName;
    if (profileCity) profileCity.textContent = data.city || "Egypt";

    const kpiFav = document.getElementById("kpi-favorites");
    const kpiBudget = document.getElementById("kpi-budget");
    const kpiHorizon = document.getElementById("kpi-horizon");

    if (kpiFav) kpiFav.textContent = String(loadFavoritesCount());
    if (kpiBudget) kpiBudget.textContent = data.budget || "8,000,000 EGP";
    if (kpiHorizon) kpiHorizon.textContent = data.horizon || "5 Years";
  };

  const loadProfile = () => {
    try {
      return JSON.parse(localStorage.getItem(PROFILE_KEY)) || null;
    } catch {
      return null;
    }
  };

  const saved = loadProfile();
  if (saved) {
    if (fullNameInput) fullNameInput.value = saved.fullName || "Omar Hassan";
    if (emailInput)
      emailInput.value = saved.email || "omar.hassan@aqarlens.com";
    if (phoneInput) phoneInput.value = saved.phone || "+20 100 234 5678";
    if (cityInput) cityInput.value = saved.city || "New Cairo, Egypt";
    if (budgetInput) budgetInput.value = saved.budget || "8,000,000 EGP";
    if (horizonInput && saved.horizon) horizonInput.value = saved.horizon;

    if (prefRoi && typeof saved.prefRoi === "boolean")
      prefRoi.checked = saved.prefRoi;
    if (prefLaunches && typeof saved.prefLaunches === "boolean") {
      prefLaunches.checked = saved.prefLaunches;
    }
    if (prefBroker && typeof saved.prefBroker === "boolean") {
      prefBroker.checked = saved.prefBroker;
    }

    if (Array.isArray(saved.areas)) {
      areaChips.forEach((chip) => {
        chip.classList.toggle(
          "is-active",
          saved.areas.includes(chip.dataset.area),
        );
      });
    }
  }

  const collectData = () => ({
    fullName: (fullNameInput?.value || "Omar Hassan").trim(),
    email: (emailInput?.value || "").trim(),
    phone: (phoneInput?.value || "").trim(),
    city: (cityInput?.value || "New Cairo, Egypt").trim(),
    budget: (budgetInput?.value || "8,000,000 EGP").trim(),
    horizon: horizonInput?.value || "5 Years",
    areas: areaChips
      .filter((chip) => chip.classList.contains("is-active"))
      .map((chip) => chip.dataset.area),
    prefRoi: Boolean(prefRoi?.checked),
    prefLaunches: Boolean(prefLaunches?.checked),
    prefBroker: Boolean(prefBroker?.checked),
  });

  renderHeaderAndKpis(collectData());

  areaChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("is-active");
    });
  });

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = collectData();

      if (!data.fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
        if (statusEl) {
          statusEl.style.color = "var(--error, #b42318)";
          statusEl.textContent = "Please enter a valid name and email address.";
        }
        return;
      }

      localStorage.setItem(PROFILE_KEY, JSON.stringify(data));
      renderHeaderAndKpis(data);

      if (statusEl) {
        statusEl.style.color = "var(--green)";
        statusEl.textContent = "Profile changes saved.";
      }
    });
  }

  if (signOutBtn) {
    signOutBtn.addEventListener("click", () => {
      localStorage.removeItem(AUTH_KEY);
      window.location.href = "../Login_Page/Login_Page.html";
    });
  }
})();
