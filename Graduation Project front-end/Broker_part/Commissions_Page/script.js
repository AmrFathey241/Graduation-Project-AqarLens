let commData = null;

function renderChart(monthly) {
  const box = document.getElementById("greenChart");
  box.textContent = "";
  const list = Array.isArray(monthly) ? monthly : [];
  const maxVal = Math.max(...list.map((m) => Math.max(0, safeNumber(m.value))), 1);

  list.forEach((item) => {
    const val = Math.max(0, safeNumber(item.value));
    const col = document.createElement("div");
    col.className = "bar-item";

    const bar = document.createElement("div");
    bar.className = item.highlight ? "bar-fill active" : "bar-fill";
    bar.style.height = `${Math.round((val / maxVal) * 84)}%`;
    bar.title = `${item.month}: ${val}k EGP`;

    const label = document.createElement("span");
    label.className = "bar-label";
    label.textContent = item.month;

    col.appendChild(bar);
    col.appendChild(label);
    box.appendChild(col);
  });
}

function renderPage(data) {
  document.getElementById("estimatedComm").textContent = formatMoney(data.estimated);
  document.getElementById("paidComm").textContent = formatMoney(data.paid);
  document.getElementById("pendingComm").textContent = formatMoney(data.pending);
  document.getElementById("closedDeals").textContent = formatNumber(data.closedDeals);

  document.getElementById("repPeriod").textContent = data.report?.period || "-";
  document.getElementById("repDeals").textContent = formatNumber(data.report?.dealsClosed);
  document.getElementById("repValue").textContent = formatMoney(data.report?.totalDealValue);
  document.getElementById("repRate").textContent = data.report?.avgRate || "0%";
  document.getElementById("repComm").textContent = formatMoney(data.report?.commission);

  renderChart(data.monthly);

  const tbody = document.getElementById("commissionsBody");
  tbody.textContent = "";
  const rows = Array.isArray(data.rows) ? data.rows : [];
  if (!rows.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.className = "empty-row";
    td.textContent = "No commission records found";
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  rows.forEach((r) => {
    const tr = document.createElement("tr");
    [r.propertyClient, formatNumber(r.dealValue), r.rate, formatMoney(r.commission)].forEach((val) => {
      const td = document.createElement("td");
      td.textContent = val;
      tr.appendChild(td);
    });

    const payTd = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = statusClass(r.payment);
    badge.textContent = r.payment;
    payTd.appendChild(badge);
    tr.appendChild(payTd);
    tbody.appendChild(tr);
  });
}

document.getElementById("btnExportMonthly").addEventListener("click", () => {
  if (!commData) return;
  const rows = [
    ["Period", commData.report?.period || "-"],
    ["Deals closed", safeNumber(commData.report?.dealsClosed)],
    ["Total deal value", formatMoney(commData.report?.totalDealValue)],
    ["Avg commission rate", commData.report?.avgRate || "0%"],
    ["Commission", formatMoney(commData.report?.commission)],
    [],
    ["Property / Client", "Deal value", "Rate", "Commission", "Payment"]
  ];
  (commData.rows || []).forEach((r) => {
    rows.push([r.propertyClient, safeNumber(r.dealValue), r.rate, formatMoney(r.commission), r.payment]);
  });
  downloadCsv("aqarlens-monthly-report.csv", rows);
});

async function init() {
  try {
    commData = await api.getCommissions();
    renderPage(commData);
    showPageError("");
  } catch (err) {
    showPageError(err.message || "Could not load commissions");
  }
}

init();