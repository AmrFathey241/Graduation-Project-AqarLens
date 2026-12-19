(() => {
  const PROJECTS = {
    "mivida-residences": {
      name: "Mivida Residences",
      area: "New Cairo",
      developer: "Emaar Misr",
      location: "Fifth Settlement, New Cairo",
      price: "7,800,000 EGP",
      roi: "13.5%",
      delivery: "Q4 2028",
      units: "38",
      rentalYield: "7.2%",
      resaleUplift: "6.3% per year",
      paymentPlan: "10% down · 8-year installments",
      mediaClass: "media--mivida",
      description:
        "A gated community with landscaped parks, retail, and direct access to the Ring Road. Apartments, townhouses and villas with flexible installment plans up to 8 years.",
      amenities: ["Swimming pools", "Gym", "24/7 Security", "Retail Plaza"],
    },
    "palm-hills-new-cairo": {
      name: "Palm Hills New Cairo",
      area: "New Cairo",
      developer: "Palm Hills",
      location: "New Cairo",
      price: "6,400,000 EGP",
      roi: "12.8%",
      delivery: "Q4 2027",
      units: "24",
      rentalYield: "6.8%",
      resaleUplift: "6.0% per year",
      paymentPlan: "5% down · 8-year installments",
      mediaClass: "media--palmhills",
      description:
        "Modern residences surrounded by green boulevards, community clubs, and easy access to major New Cairo axes.",
      amenities: ["Clubhouse", "Jogging tracks", "24/7 Security", "Kids area"],
    },
    "hyde-park-north-coast": {
      name: "Hyde Park North Coast",
      area: "North Coast",
      developer: "Hyde Park",
      location: "Sidi Abdel Rahman, North Coast",
      price: "9,200,000 EGP",
      roi: "15.2%",
      delivery: "Q2 2029",
      units: "19",
      rentalYield: "8.4%",
      resaleUplift: "6.8% per year",
      paymentPlan: "5% down · 8-year installments",
      mediaClass: "media--hydepark",
      description:
        "Coastal chalets and villas on the Mediterranean with private beachfront access, lagoons, and resort amenities.",
      amenities: ["Private beach", "Lagoon", "Beach club", "24/7 Security"],
    },
  };

  // 1. Read ?project= from URL (fallback to Mivida Residences)
  const params = new URLSearchParams(window.location.search);
  const requestedSlug = params.get("project");
  const projectSlug = PROJECTS[requestedSlug]
    ? requestedSlug
    : "mivida-residences";
  const project = PROJECTS[projectSlug];

  // 2. Update page content dynamically
  document.title = `Aqar Lens — ${project.name}`;

  const breadcrumbArea = document.getElementById("breadcrumb-area");
  const breadcrumbProject = document.getElementById("breadcrumb-project");
  if (breadcrumbArea) breadcrumbArea.textContent = project.area;
  if (breadcrumbProject) breadcrumbProject.textContent = project.name;

  const kpiValues = document.querySelectorAll(".kpi-card__value");
  if (kpiValues.length >= 4) {
    kpiValues[0].textContent = project.price;
    kpiValues[1].textContent = project.roi;
    kpiValues[2].textContent = project.delivery;
    kpiValues[3].textContent = project.units;
  }

  const galleryHero = document.querySelector(".gallery-hero");
  if (galleryHero) {
    galleryHero.className = `gallery-hero ${project.mediaClass}`;
  }

  const titleEl = document.querySelector(".detail-card__head h1");
  const subEl = document.querySelector(".detail-card__sub");
  const roiBadge = document.querySelector(".detail-card__head .badge--roi");
  const copyEl = document.querySelector(".detail-card__copy");
  const amenitiesEl = document.querySelector(".amenities-list");

  if (titleEl) titleEl.textContent = project.name;
  if (subEl) {
    subEl.innerHTML = `Developer: <strong>${project.developer}</strong> · Location: <strong>${project.location}</strong>`;
  }
  if (roiBadge) roiBadge.textContent = `ROI ${project.roi}`;
  if (copyEl) copyEl.textContent = project.description;
  if (amenitiesEl) {
    amenitiesEl.innerHTML = project.amenities
      .map((item) => `<li>${item}</li>`)
      .join("");
  }

  const investmentValues = document.querySelectorAll(".investment-item dd");
  if (investmentValues.length >= 4) {
    investmentValues[0].textContent = project.roi;
    investmentValues[1].textContent = project.rentalYield;
    investmentValues[2].textContent = project.resaleUplift;
    investmentValues[3].textContent = project.paymentPlan;
  }

  // 3. Favorites toggle (persisted per project in localStorage)
  const favoriteBtn = document.getElementById("favorite-btn");
  const STORAGE_KEY = "aqarlens_favorites";

  const getFavorites = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  };

  const setFavoriteUI = (isSaved) => {
    if (!favoriteBtn) return;
    favoriteBtn.setAttribute("aria-pressed", String(isSaved));
    favoriteBtn.textContent = isSaved
      ? "Saved in Favorites"
      : "Add to Favorites";
  };

  if (favoriteBtn) {
    setFavoriteUI(getFavorites().includes(projectSlug));

    favoriteBtn.addEventListener("click", () => {
      const favorites = new Set(getFavorites());
      const nowSaved = !favorites.has(projectSlug);

      if (nowSaved) {
        favorites.add(projectSlug);
      } else {
        favorites.delete(projectSlug);
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify([...favorites]));
      setFavoriteUI(nowSaved);
    });
  }

  // 4. Contact Broker button focuses contact field
  const contactBrokerBtn = document.getElementById("contact-broker-top");
  const inquiryForm = document.getElementById("inquiry-form");
  if (contactBrokerBtn && inquiryForm) {
    contactBrokerBtn.addEventListener("click", () => {
      const contactInput = inquiryForm.querySelector('input[name="contact"]');
      if (contactInput) {
        contactInput.focus();
      }
    });
  }

  // 5. Gallery badge trigger
  const galleryBtn = document.getElementById("open-gallery");
  if (galleryBtn) {
    galleryBtn.addEventListener("click", () => {
      alert(
        `Gallery viewer: 12 photos of ${project.name} (connect to your lightbox/modal here).`,
      );
    });
  }

  // 6. Inquiry form validation & confirmation message
  const inquiryStatus = document.getElementById("inquiry-status");
  if (inquiryForm && inquiryStatus) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(inquiryForm);
      const fullName = String(formData.get("fullName") || "").trim();
      const contact = String(formData.get("contact") || "").trim();

      if (!fullName || !contact) {
        inquiryStatus.style.color = "var(--error)";
        inquiryStatus.textContent =
          "Please enter your name and phone or email.";
        return;
      }

      inquiryStatus.style.color = "var(--green)";
      inquiryStatus.textContent = `Request sent, ${fullName}. A broker will reach out shortly at ${contact}.`;
      inquiryForm.reset();
    });
  }
})();
(() => {
  const PROJECTS = {
    "mivida-residences": {
      name: "Mivida Residences",
      area: "New Cairo",
      developer: "Emaar Misr",
      location: "Fifth Settlement, New Cairo",
      price: "7,800,000 EGP",
      roi: "13.5%",
      delivery: "Q4 2028",
      units: "38",
      rentalYield: "7.2%",
      resaleUplift: "6.3% per year",
      paymentPlan: "10% down · 8-year installments",
      mediaClass: "media--mivida",
      description:
        "A gated community with landscaped parks, retail, and direct access to the Ring Road. Apartments, townhouses and villas with flexible installment plans up to 8 years.",
      amenities: ["Swimming pools", "Gym", "24/7 Security", "Retail Plaza"],
    },
    "palm-hills-new-cairo": {
      name: "Palm Hills New Cairo",
      area: "New Cairo",
      developer: "Palm Hills",
      location: "New Cairo",
      price: "6,400,000 EGP",
      roi: "12.8%",
      delivery: "Q4 2027",
      units: "24",
      rentalYield: "6.8%",
      resaleUplift: "6.0% per year",
      paymentPlan: "5% down · 8-year installments",
      mediaClass: "media--palmhills",
      description:
        "Modern residences surrounded by green boulevards, community clubs, and easy access to major New Cairo axes.",
      amenities: ["Clubhouse", "Jogging tracks", "24/7 Security", "Kids area"],
    },
    "hyde-park-north-coast": {
      name: "Hyde Park North Coast",
      area: "North Coast",
      developer: "Hyde Park",
      location: "Sidi Abdel Rahman, North Coast",
      price: "9,200,000 EGP",
      roi: "15.2%",
      delivery: "Q2 2029",
      units: "19",
      rentalYield: "8.4%",
      resaleUplift: "6.8% per year",
      paymentPlan: "5% down · 8-year installments",
      mediaClass: "media--hydepark",
      description:
        "Coastal chalets and villas on the Mediterranean with private beachfront access, lagoons, and resort amenities.",
      amenities: ["Private beach", "Lagoon", "Beach club", "24/7 Security"],
    },
  };

  // 1. Read ?project= from URL (fallback to Mivida Residences)
  const params = new URLSearchParams(window.location.search);
  const requestedSlug = params.get("project");
  const projectSlug = PROJECTS[requestedSlug]
    ? requestedSlug
    : "mivida-residences";
  const project = PROJECTS[projectSlug];

  // 2. Update page content dynamically
  document.title = `Aqar Lens — ${project.name}`;

  const breadcrumbArea = document.getElementById("breadcrumb-area");
  const breadcrumbProject = document.getElementById("breadcrumb-project");
  if (breadcrumbArea) breadcrumbArea.textContent = project.area;
  if (breadcrumbProject) breadcrumbProject.textContent = project.name;

  const kpiValues = document.querySelectorAll(".kpi-card__value");
  if (kpiValues.length >= 4) {
    kpiValues[0].textContent = project.price;
    kpiValues[1].textContent = project.roi;
    kpiValues[2].textContent = project.delivery;
    kpiValues[3].textContent = project.units;
  }

  const galleryHero = document.querySelector(".gallery-hero");
  if (galleryHero) {
    galleryHero.className = `gallery-hero ${project.mediaClass}`;
  }

  const titleEl = document.querySelector(".detail-card__head h1");
  const subEl = document.querySelector(".detail-card__sub");
  const roiBadge = document.querySelector(".detail-card__head .badge--roi");
  const copyEl = document.querySelector(".detail-card__copy");
  const amenitiesEl = document.querySelector(".amenities-list");

  if (titleEl) titleEl.textContent = project.name;
  if (subEl) {
    subEl.innerHTML = `Developer: <strong>${project.developer}</strong> · Location: <strong>${project.location}</strong>`;
  }
  if (roiBadge) roiBadge.textContent = `ROI ${project.roi}`;
  if (copyEl) copyEl.textContent = project.description;
  if (amenitiesEl) {
    amenitiesEl.innerHTML = project.amenities
      .map((item) => `<li>${item}</li>`)
      .join("");
  }

  const investmentValues = document.querySelectorAll(".investment-item dd");
  if (investmentValues.length >= 4) {
    investmentValues[0].textContent = project.roi;
    investmentValues[1].textContent = project.rentalYield;
    investmentValues[2].textContent = project.resaleUplift;
    investmentValues[3].textContent = project.paymentPlan;
  }

  // 3. Favorites toggle (persisted per project in localStorage)
  const favoriteBtn = document.getElementById("favorite-btn");
  const STORAGE_KEY = "aqarlens_favorites";

  const getFavorites = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  };

  const setFavoriteUI = (isSaved) => {
    if (!favoriteBtn) return;
    favoriteBtn.setAttribute("aria-pressed", String(isSaved));
    favoriteBtn.textContent = isSaved
      ? "Saved in Favorites"
      : "Add to Favorites";
  };

  if (favoriteBtn) {
    setFavoriteUI(getFavorites().includes(projectSlug));

    favoriteBtn.addEventListener("click", () => {
      const favorites = new Set(getFavorites());
      const nowSaved = !favorites.has(projectSlug);

      if (nowSaved) {
        favorites.add(projectSlug);
      } else {
        favorites.delete(projectSlug);
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify([...favorites]));
      setFavoriteUI(nowSaved);
    });
  }

  // 4. Contact Broker button focuses contact field
  const contactBrokerBtn = document.getElementById("contact-broker-top");
  const inquiryForm = document.getElementById("inquiry-form");
  if (contactBrokerBtn && inquiryForm) {
    contactBrokerBtn.addEventListener("click", () => {
      const contactInput = inquiryForm.querySelector('input[name="contact"]');
      if (contactInput) {
        contactInput.focus();
      }
    });
  }

  // 5. Gallery badge trigger
  const galleryBtn = document.getElementById("open-gallery");
  if (galleryBtn) {
    galleryBtn.addEventListener("click", () => {
      alert(
        `Gallery viewer: 12 photos of ${project.name} (connect to your lightbox/modal here).`,
      );
    });
  }

  // 6. Inquiry form validation & confirmation message
  const inquiryStatus = document.getElementById("inquiry-status");
  if (inquiryForm && inquiryStatus) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(inquiryForm);
      const fullName = String(formData.get("fullName") || "").trim();
      const contact = String(formData.get("contact") || "").trim();

      if (!fullName || !contact) {
        inquiryStatus.style.color = "var(--error)";
        inquiryStatus.textContent =
          "Please enter your name and phone or email.";
        return;
      }

      inquiryStatus.style.color = "var(--green)";
      inquiryStatus.textContent = `Request sent, ${fullName}. A broker will reach out shortly at ${contact}.`;
      inquiryForm.reset();
    });
  }
})();
