let allRequests = [];
let selectedType = "All";
const ALLOWED_TYPES = ["All", "Buying", "Selling"];

const viewModal = document.getElementById("viewModal");
const closeViewModal = () => viewModal.classList.add("hidden");

function openViewModal(item) {
  const box = document.getElementById("viewContent");
  box.textContent = "";
  [
    ["Client", item.client],
    ["Type", item.type],
    ["Property", item.property],
    ["Location", item.location],
    ["Budget", formatMoney(item.budget)],
    ["Date", item.date],
    ["Status", item.status]
  ].forEach(([k, v]) => {
    const row = document.createElement("div");
    row.className = "detail-row";
    const label = document.createElement("span");
    label.textContent = k;
    const val = document.createElement("strong");
    val.textContent = v;
    row.appendChild(label);
    row.appendChild(val);
    box.appendChild(row);
  });
  viewModal.classList.remove("hidden");
}

function renderTable() {
  const term = cleanText(document.getElementById("searchInput").value).toLowerCase();
  const rawStatus = document.getElementById("statusFilter").value;
  const statusVal = ["All", ...ALLOWED_REQUEST_STATUSES].includes(rawStatus) ? rawStatus : "All";
  const typeVal = ALLOWED_TYPES.includes(selectedType) ? selectedType : "All";
  const tbody = document.getElementById("requestsBody");
  tbody.textContent = "";

  const filtered = allRequests.filter((r) => {
    const matchesType = typeVal === "All" || r.type === typeVal;
    const matchesStatus = statusVal === "All" || r.status === statusVal;
    const matchesText =
      String(r.client).toLowerCase().includes(term) ||
      String(r.property).toLowerCase().includes(term) ||
      String(r.location).toLowerCase().includes(term);
    return matchesType && matchesStatus && matchesText;
  });

  if (!filtered.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 8;
    td.className = "empty-row";
    td.textContent = "No matching requests found";
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  filtered.forEach((item) => {
    const tr = document.createElement("tr");
    [item.client, item.type, item.property, item.location, formatNumber(item.budget), item.date].forEach((val) => {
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

    if (item.status === "Pending") {
      const acc = document.createElement("button");
      acc.type = "button";
      acc.className = "btn btn-sm btn-accept";
      acc.textContent = "Accept";
      acc.addEventListener("click", () => changeStatus(item.id, "Accepted", acc));

      const rej = document.createElement("button");
      rej.type = "button";
      rej.className = "btn btn-sm btn-reject";
      rej.textContent = "Reject";
      rej.addEventListener("click", () => changeStatus(item.id, "Rejected", rej));

      wrap.appendChild(acc);
      wrap.appendChild(rej);
    }

    const view = document.createElement("button");
    view.type = "button";
    view.className = "btn btn-sm btn-navy";
    view.textContent = "View";
    view.addEventListener("click", () => openViewModal(item));
    wrap.appendChild(view);

    actTd.appendChild(wrap);
    tr.appendChild(actTd);
    tbody.appendChild(tr);
  });
}

async function changeStatus(id, status, btn) {
  if (status === "Rejected" && !confirm("Are you sure you want to reject this request?")) {
    return;
  }
  btn.disabled = true;
  showPageError("");
  try {
    allRequests = await api.updateRequestStatus(id, status);
    renderTable();
  } catch (err) {
    showPageError(err.message || "Could not update status");
    btn.disabled = false;
  }
}

document.querySelectorAll(".pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    const val = pill.dataset.type;
    if (!ALLOWED_TYPES.includes(val)) return;
    document.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    selectedType = val;
    renderTable();
  });
});

document.getElementById("searchInput").addEventListener("input", renderTable);
document.getElementById("statusFilter").addEventListener("change", renderTable);
document.getElementById("closeViewModal").addEventListener("click", closeViewModal);
document.getElementById("okViewModal").addEventListener("click", closeViewModal);
viewModal.addEventListener("click", (e) => {
  if (e.target === viewModal) closeViewModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeViewModal();
});

async function init() {
  try {
    const data = await api.getRequests();
    allRequests = Array.isArray(data) ? data : [];
    renderTable();
    showPageError("");
  } catch (err) {
    showPageError(err.message || "Could not load requests");
  }
}

init();