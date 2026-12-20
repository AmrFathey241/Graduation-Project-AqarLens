let listings = [];

const formModal = document.getElementById("formModal");
const detailsModal = document.getElementById("detailsModal");

const fieldMap = {
  property: ["propInput", "errProp"],
  location: ["locInput", "errLoc"],
  price: ["priceInput", "errPrice"],
  type: ["typeInput", "errType"],
  owner: ["ownerInput", "errOwner"],
  status: ["statusInput", "errStatus"]
};

function clearFormErrors() {
  Object.values(fieldMap).forEach(([inputId, errId]) => {
    setFieldError(inputId, errId, "");
  });
  const general = document.getElementById("formGeneralError");
  general.textContent = "";
  general.classList.add("hidden");
}

function populateLocations() {
  const select = document.getElementById("locationFilter");
  const current = select.value;
  select.textContent = "";

  const allOpt = document.createElement("option");
  allOpt.value = "All";
  allOpt.textContent = "Location: All";
  select.appendChild(allOpt);

  const uniqueLocs = [...new Set(listings.map((l) => l.location))];
  uniqueLocs.forEach((loc) => {
    const opt = document.createElement("option");
    opt.value = loc;
    opt.textContent = loc;
    select.appendChild(opt);
  });

  if (uniqueLocs.includes(current)) select.value = current;
}

function openForm(item = null) {
  if (item && item.status === "Sold") return;
  clearFormErrors();
  document.getElementById("formModalTitle").textContent = item ? "Edit Listing" : "Add New Listing";
  document.getElementById("editId").value = item ? item.id : "";
  document.getElementById("propInput").value = item ? item.property : "";
  document.getElementById("locInput").value = item ? item.location : "";
  document.getElementById("priceInput").value = item ? item.price : "";
  document.getElementById("typeInput").value = item ? item.type : "Apartment";
  document.getElementById("ownerInput").value = item ? item.owner : "";
  document.getElementById("statusInput").value = item ? item.status : "In Review";
  formModal.classList.remove("hidden");
}

function closeForm() {
  formModal.classList.add("hidden");
}

function closeDetails() {
  detailsModal.classList.add("hidden");
}

function openDetails(item) {
  const box = document.getElementById("detailsContent");
  box.textContent = "";
  [
    ["Property", item.property],
    ["Location", item.location],
    ["Price", formatMoney(item.price)],
    ["Type", item.type],
    ["Owner", item.owner],
    ["Listed", item.listed],
    ["Status", item.status]
  ].forEach(([k, v]) => {
    const row = document.createElement("div");
    row.className = "detail-row";
    const s = document.createElement("span");
    s.textContent = k;
    const b = document.createElement("strong");
    b.textContent = v;
    row.appendChild(s);
    row.appendChild(b);
    box.appendChild(row);
  });
  detailsModal.classList.remove("hidden");
}

function renderTable() {
  const term = cleanText(document.getElementById("searchInput").value).toLowerCase();
  const rawType = document.getElementById("typeFilter").value;
  const rawStatus = document.getElementById("statusFilter").value;
  const typeVal = ["All", ...ALLOWED_LISTING_TYPES].includes(rawType) ? rawType : "All";
  const statusVal = ["All", ...ALLOWED_LISTING_STATUSES].includes(rawStatus) ? rawStatus : "All";
  const locVal = document.getElementById("locationFilter").value;
  const tbody = document.getElementById("listingsBody");
  tbody.textContent = "";

  const filtered = listings.filter((l) => {
    const okType = typeVal === "All" || l.type === typeVal;
    const okStatus = statusVal === "All" || l.status === statusVal;
    const okLoc = locVal === "All" || l.location === locVal;
    const okText =
      String(l.property).toLowerCase().includes(term) ||
      String(l.location).toLowerCase().includes(term) ||
      String(l.owner).toLowerCase().includes(term);
    return okType && okStatus && okLoc && okText;
  });

  if (!filtered.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 8;
    td.className = "empty-row";
    td.textContent = "No matching listings found";
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  filtered.forEach((item) => {
    const tr = document.createElement("tr");
    [item.property, item.location, formatNumber(item.price), item.type, item.owner, item.listed].forEach((val) => {
      const td = document.createElement("td");
      td.textContent = val;
      tr.appendChild(td);
    });

    const stTd = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = statusClass(item.status);
    badge.textContent = item.status;
    stTd.appendChild(badge);
    tr.appendChild(stTd);

    const actTd = document.createElement("td");
    const wrap = document.createElement("div");
    wrap.className = "actions-cell";

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "btn btn-sm btn-navy";
    detailsBtn.textContent = "Details";
    detailsBtn.addEventListener("click", () => openDetails(item));
    wrap.appendChild(detailsBtn);

    if (item.status !== "Sold") {
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn btn-sm btn-gold";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => openForm(item));
      wrap.appendChild(editBtn);
    }

    actTd.appendChild(wrap);
    tr.appendChild(actTd);
    tbody.appendChild(tr);
  });
}

document.getElementById("btnAddListing").addEventListener("click", () => openForm());
document.getElementById("closeFormModal").addEventListener("click", closeForm);
document.getElementById("cancelFormModal").addEventListener("click", closeForm);
document.getElementById("closeDetailsModal").addEventListener("click", closeDetails);
document.getElementById("okDetailsModal").addEventListener("click", closeDetails);

formModal.addEventListener("click", (e) => {
  if (e.target === formModal) closeForm();
});
detailsModal.addEventListener("click", (e) => {
  if (e.target === detailsModal) closeDetails();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeForm();
    closeDetails();
  }
});

Object.entries(fieldMap).forEach(([, [inputId, errId]]) => {
  const el = document.getElementById(inputId);
  el.addEventListener("input", () => setFieldError(inputId, errId, ""));
  el.addEventListener("change", () => setFieldError(inputId, errId, ""));
});

document.getElementById("searchInput").addEventListener("input", renderTable);
document.getElementById("typeFilter").addEventListener("change", renderTable);
document.getElementById("statusFilter").addEventListener("change", renderTable);
document.getElementById("locationFilter").addEventListener("change", renderTable);

document.getElementById("listingForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearFormErrors();

  const editId = document.getElementById("editId").value.trim();
  const raw = {
    property: document.getElementById("propInput").value,
    location: document.getElementById("locInput").value,
    price: document.getElementById("priceInput").value,
    type: document.getElementById("typeInput").value,
    owner: document.getElementById("ownerInput").value,
    status: document.getElementById("statusInput").value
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
    if (editId) {
      await api.updateListing(editId, check.data);
    } else {
      await api.addListing(check.data);
    }
    listings = await api.getListings();
    populateLocations();
    renderTable();
    closeForm();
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
    const data = await api.getListings();
    listings = Array.isArray(data) ? data : [];
    populateLocations();
    renderTable();
    showPageError("");
  } catch (err) {
    showPageError(err.message || "Could not load listings");
  }
}

init();