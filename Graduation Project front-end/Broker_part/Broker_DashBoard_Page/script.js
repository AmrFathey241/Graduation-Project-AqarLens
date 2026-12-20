let currentData = null;

const fieldMap = {
  property: ["listingProperty", "errProperty"],
  location: ["listingLocation", "errLocation"],
  type: ["listingType", "errType"],
  owner: ["listingOwner", "errOwner"],
  price: ["listingPrice", "errPrice"]
};

function clearFormErrors() {
  Object.values(fieldMap).forEach(([inputId, errId]) => {
    setFieldError(inputId, errId, "");
  });
  const general = document.getElementById("formGeneralError");
  general.textContent = "";
  general.classList.add("hidden");
}

function renderChart(performance) {
  const box = document.getElementById("barChart");
  box.textContent = "";
  const list = Array.isArray(performance) ? performance : [];
  const maxVal = Math.max(...list.map((p) => Math.max(0, safeNumber(p.deals))), 1);

  list.forEach((item) => {
    const val = Math.max(0, safeNumber(item.deals));
    const col = document.createElement("div");
    col.className = "bar-item";

    const bar = document.createElement("div");
    bar.className = item.highlight ? "bar-fill active" : "bar-fill";
    bar.style.height = `${Math.round((val / maxVal) * 84)}%`;
    bar.title = `${item.month}: ${val} deals`;

    const label = document.createElement("span");
    label.className = "bar-label";
    label.textContent = item.month;

    col.appendChild(bar);
    col.appendChild(label);
    box.appendChild(col);
  });
}

function renderDashboard(data) {
  document.getElementById("welcomeName").textContent = data.user?.name || "Amr";
  document.getElementById("totalClients").textContent = formatNumber(data.stats?.totalClients);
  document.getElementById("activeLeads").textContent = formatNumber(data.stats?.activeLeads);
  document.getElementById("totalListings").textContent = formatNumber(data.stats?.totalListings);
  document.getElementById("closedDeals").textContent = formatNumber(data.stats?.closedDeals);
  document.getElementById("monthlyEarnings").textContent = formatMoney(data.stats?.monthlyEarnings);

  renderChart(data.performance);

  const reqList = document.getElementById("recentRequests");
  reqList.textContent = "";
  const requests = Array.isArray(data.requests) ? data.requests : [];
  if (!requests.length) {
    const li = document.createElement("li");
    li.textContent = "No recent requests";
    reqList.appendChild(li);
  } else {
    requests.forEach((r) => {
      const li = document.createElement("li");
      const shortType = r.type === "Buying" ? "Buy" : "Sell";
      const budgetText = r.budgetLabel || `${(safeNumber(r.budget) / 1000000).toFixed(1).replace(/\.0$/, "")}M EGP`;
      li.textContent = `${r.client} · ${shortType} · ${r.property}, ${r.location} · ${budgetText}`;
      reqList.appendChild(li);
    });
  }

  const actList = document.getElementById("recentActivities");
  actList.textContent = "";
  const activities = Array.isArray(data.activities) ? data.activities : [];
  if (!activities.length) {
    const li = document.createElement("li");
    li.textContent = "No recent activities";
    actList.appendChild(li);
  } else {
    activities.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      actList.appendChild(li);
    });
  }
}

const modal = document.getElementById("listingModal");
const openModal = () => {
  clearFormErrors();
  modal.classList.remove("hidden");
};
const closeModal = () => modal.classList.add("hidden");

document.getElementById("btnAddListing").addEventListener("click", openModal);
document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("cancelModal").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

Object.entries(fieldMap).forEach(([, [inputId, errId]]) => {
  const el = document.getElementById(inputId);
  el.addEventListener("input", () => setFieldError(inputId, errId, ""));
  el.addEventListener("change", () => setFieldError(inputId, errId, ""));
});

document.getElementById("btnExportReport").addEventListener("click", () => {
  if (!currentData) return;
  downloadCsv("aqarlens-dashboard-report.csv", [
    ["Metric", "Value"],
    ["Total Clients", safeNumber(currentData.stats?.totalClients)],
    ["Active Leads", safeNumber(currentData.stats?.activeLeads)],
    ["Total Listings", safeNumber(currentData.stats?.totalListings)],
    ["Closed Deals", safeNumber(currentData.stats?.closedDeals)],
    ["Monthly Earnings", formatMoney(currentData.stats?.monthlyEarnings)]
  ]);
});

document.getElementById("listingForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearFormErrors();

  const raw = {
    property: document.getElementById("listingProperty").value,
    location: document.getElementById("listingLocation").value,
    type: document.getElementById("listingType").value,
    owner: document.getElementById("listingOwner").value,
    price: document.getElementById("listingPrice").value,
    status: "In Review"
  };

  const check = validateListing(raw);
  if (!check.valid) {
    Object.entries(check.errors).forEach(([key, msg]) => {
      if (fieldMap[key]) setFieldError(fieldMap[key][0], fieldMap[key][1], msg);
    });
    return;
  }

  const btn = document.getElementById("saveListingBtn");
  btn.disabled = true;
  try {
    await api.addListing(check.data);
    currentData = await api.getDashboard();
    renderDashboard(currentData);
    e.target.reset();
    closeModal();
  } catch (err) {
    const general = document.getElementById("formGeneralError");
    general.textContent = err.message || "Could not save listing";
    general.classList.remove("hidden");
  } finally {
    btn.disabled = false;
  }
});

async function init() {
  try {
    currentData = await api.getDashboard();
    renderDashboard(currentData);
    showPageError("");
  } catch (err) {
    showPageError(err.message || "Could not load dashboard");
  }
}

init();