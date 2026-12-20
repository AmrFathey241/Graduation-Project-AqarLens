// set USE_BACKEND to true when backend is ready
const API_BASE = "http://localhost:5000/api/broker";
const USE_BACKEND = false;
const STORAGE_KEY = "aqarlens_broker_v1";

const ALLOWED_LISTING_TYPES = ["Apartment", "Villa", "Chalet", "Office"];
const ALLOWED_LISTING_STATUSES = ["In Review", "Published", "Sold", "Rejected"];
const ALLOWED_REQUEST_STATUSES = ["Pending", "Accepted", "Rejected"];
const ALLOWED_CHAT_FILE_TYPES = ["image/png", "image/jpeg", "application/pdf"];
const ALLOWED_CHAT_EXTENSIONS = [".png", ".jpg", ".jpeg", ".pdf"];
const MAX_CHAT_FILE_SIZE = 5 * 1024 * 1024;

const SAFE_TEXT_RE = /^[a-zA-Z0-9\u0600-\u06FF\s.,'&()\-/#]+$/;
const NAME_RE = /^[a-zA-Z\u0600-\u06FF\s'.\-]{2,60}$/;
const CONTROL_CHARS_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;

const DEFAULT_DATA = {
  user: { name: "Amr" },
  stats: {
    totalClients: 248,
    activeLeads: 37,
    totalListings: 64,
    closedDeals: 19,
    monthlyEarnings: 412500
  },
  performance: [
    { month: "Jul", deals: 9 },
    { month: "Aug", deals: 13 },
    { month: "Sep", deals: 11 },
    { month: "Oct", deals: 17 },
    { month: "Nov", deals: 20, highlight: true },
    { month: "Dec", deals: 15 }
  ],
  activities: [
    "Deal closed: Mivida 3BR, 7.8M EGP",
    "New message from Mona Adel",
    "Listing approved: Palm Hills villa",
    "Commission paid: 58,500 EGP"
  ],
  requests: [
    { id: 1, client: "Mona Adel", type: "Buying", property: "Apartment", location: "New Cairo", budget: 6000000, budgetLabel: "6M EGP", date: "12 Dec", status: "Pending" },
    { id: 2, client: "Tarek Samir", type: "Selling", property: "Villa", location: "Sheikh Zayed", budget: 15000000, budgetLabel: "15M EGP", date: "11 Dec", status: "Pending" },
    { id: 3, client: "Laila Nabil", type: "Buying", property: "Chalet", location: "North Coast", budget: 9000000, budgetLabel: "9M EGP", date: "09 Dec", status: "Accepted" },
    { id: 4, client: "Hossam Ragab", type: "Buying", property: "Office", location: "New Capital", budget: 4000000, budgetLabel: "4M EGP", date: "07 Dec", status: "Pending" },
    { id: 5, client: "Yasmin Farouk", type: "Selling", property: "Apartment", location: "Maadi", budget: 5200000, budgetLabel: "5.2M EGP", date: "05 Dec", status: "Rejected" }
  ],
  chats: [
    {
      id: 1,
      initials: "OH",
      color: "#e3dcfb",
      client: "Omar Hassan",
      preview: "Buying Apartment, New Cairo 6M EGP",
      messages: [
        { from: "broker", text: "Hello Omar, how can I help with Mivida Residences?" },
        { from: "client", text: "I'm interested in a 3 bedroom. What is the payment plan?" },
        { from: "broker", text: "10% down payment, then 8 years of installments. Around 78,000 EGP per month." },
        { from: "client", text: "Great. Can we schedule a visit this Thursday?" },
        { from: "broker", text: "Sure, 3 PM works. I'll send the brochure." }
      ]
    },
    {
      id: 2,
      initials: "TS",
      color: "#f5c894",
      client: "Tarek Samir",
      preview: "Sent villa documents",
      messages: [
        { from: "client", text: "Sent villa documents for review." },
        { from: "broker", text: "Received, thanks Tarek. I'll review them today." }
      ]
    },
    {
      id: 3,
      initials: "LN",
      color: "#bff0c7",
      client: "Laila Nabil",
      preview: "Thanks, noted.",
      messages: [
        { from: "broker", text: "The chalet brochure has been sent to your email." },
        { from: "client", text: "Thanks, noted." }
      ]
    },
    {
      id: 4,
      initials: "HR",
      color: "#7fa9de",
      client: "Hossam Ragab",
      preview: "Any office in New Capital?",
      messages: [
        { from: "client", text: "Any office in New Capital?" },
        { from: "broker", text: "Yes, we have one at Capital Business Park for 4.1M EGP." }
      ]
    }
  ],
  listings: [
    { id: 1, property: "Mivida 3BR Apartment", location: "New Cairo", price: 7800000, type: "Apartment", owner: "Mona Adel", listed: "10 Dec", status: "Published" },
    { id: 2, property: "Palm Hills Villa", location: "6th of October", price: 18900000, type: "Villa", owner: "Tarek Samir", listed: "08 Dec", status: "In Review" },
    { id: 3, property: "Marassi Chalet", location: "North Coast", price: 9800000, type: "Chalet", owner: "Laila Nabil", listed: "02 Dec", status: "Sold" },
    { id: 4, property: "Office, Capital Business Park", location: "New Capital", price: 4100000, type: "Office", owner: "Hossam Ragab", listed: "28 Nov", status: "Published" },
    { id: 5, property: "2BR Apartment, Maadi", location: "Cairo", price: 5200000, type: "Apartment", owner: "Yasmin Farouk", listed: "20 Nov", status: "Rejected" }
  ],
  commissions: {
    estimated: 740000,
    paid: 412500,
    pending: 327500,
    closedDeals: 19,
    monthly: [
      { month: "Jul", value: 48 },
      { month: "Aug", value: 67 },
      { month: "Sep", value: 55 },
      { month: "Oct", value: 86 },
      { month: "Nov", value: 105, highlight: true },
      { month: "Dec", value: 80 }
    ],
    report: {
      period: "December 2026",
      dealsClosed: 4,
      totalDealValue: 38400000,
      avgRate: "2.5%",
      commission: 960000
    },
    rows: [
      { propertyClient: "Mivida 3BR Mona Adel", dealValue: 7800000, rate: "2.5%", commission: 195000, payment: "Paid" },
      { propertyClient: "Marassi Chalet Laila Nabil", dealValue: 9800000, rate: "2.5%", commission: 245000, payment: "Pending" },
      { propertyClient: "Capital Office Hossam Ragab", dealValue: 4100000, rate: "3%", commission: 123000, payment: "Paid" }
    ]
  }
};

function cleanText(val) {
  return String(val ?? "").replace(/\s+/g, " ").trim();
}

function validateListing(input) {
  const errors = {};
  const property = cleanText(input.property);
  const location = cleanText(input.location);
  const owner = cleanText(input.owner);
  const type = String(input.type ?? "");
  const status = String(input.status ?? "In Review");
  const rawPrice = String(input.price ?? "").trim();
  const price = Number(rawPrice);

  if (!property) {
    errors.property = "Property name is required";
  } else if (property.length < 3 || property.length > 80 || !SAFE_TEXT_RE.test(property)) {
    errors.property = "Use 3 to 80 letters, numbers, or basic punctuation";
  }

  if (!location) {
    errors.location = "Location is required";
  } else if (location.length < 2 || location.length > 60 || !SAFE_TEXT_RE.test(location)) {
    errors.location = "Use 2 to 60 valid characters";
  }

  if (!owner) {
    errors.owner = "Owner name is required";
  } else if (!NAME_RE.test(owner)) {
    errors.owner = "Enter letters only (2 to 60 characters)";
  }

  if (!ALLOWED_LISTING_TYPES.includes(type)) {
    errors.type = "Choose a valid property type";
  }

  if (!ALLOWED_LISTING_STATUSES.includes(status)) {
    errors.status = "Choose a valid status";
  }

  if (!rawPrice || !/^\d+$/.test(rawPrice) || !Number.isFinite(price)) {
    errors.price = "Enter a valid whole number";
  } else if (price < 10000 || price > 1000000000) {
    errors.price = "Price must be between 10,000 and 1,000,000,000 EGP";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: { property, location, owner, type, status, price }
  };
}

function validateMessage(text, file = null) {
  const cleaned = cleanText(text);
  if (!cleaned && !file) {
    return { valid: false, error: "Type a message or attach a file first", text: "" };
  }
  if (cleaned.length > 500) {
    return { valid: false, error: "Message cannot exceed 500 characters", text: cleaned };
  }
  if (CONTROL_CHARS_RE.test(cleaned)) {
    return { valid: false, error: "Message contains unsupported characters", text: cleaned };
  }
  return { valid: true, error: "", text: cleaned };
}

function validateChatFile(file) {
  if (!file) return { valid: true, error: "" };
  const name = String(file.name || "").toLowerCase();
  const extOk = ALLOWED_CHAT_EXTENSIONS.some((ext) => name.endsWith(ext));
  const typeOk = ALLOWED_CHAT_FILE_TYPES.includes(file.type);
  if (!extOk || !typeOk) {
    return { valid: false, error: "Only PDF, JPG, and PNG files are allowed" };
  }
  if (file.size <= 0 || file.size > MAX_CHAT_FILE_SIZE) {
    return { valid: false, error: "File size must be under 5 MB" };
  }
  return { valid: true, error: "" };
}

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errorId);
  if (input) input.classList.toggle("input-error", Boolean(message));
  if (err) err.textContent = message || "";
}

function showPageError(message) {
  const el = document.getElementById("pageError");
  if (!el) return;
  el.textContent = message || "";
  el.classList.toggle("hidden", !message);
}

function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const copy = JSON.parse(JSON.stringify(DEFAULT_DATA));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(copy));
      return copy;
    }
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      !parsed.stats ||
      !parsed.commissions ||
      !Array.isArray(parsed.listings) ||
      !Array.isArray(parsed.requests) ||
      !Array.isArray(parsed.chats) ||
      !Array.isArray(parsed.performance) ||
      !Array.isArray(parsed.activities)
    ) {
      throw new Error("Invalid store");
    }
    return parsed;
  } catch {
    const copy = JSON.parse(JSON.stringify(DEFAULT_DATA));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(copy));
    return copy;
  }
}

function writeStore(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function safeNumber(num) {
  const n = Number(num);
  return Number.isFinite(n) ? n : 0;
}

function formatNumber(num) {
  return safeNumber(num).toLocaleString("en-US");
}

function formatMoney(num) {
  return `${formatNumber(num)} EGP`;
}

function statusClass(status) {
  return `badge badge-${String(status).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function safeCsvCell(value) {
  let str = String(value ?? "");
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

function downloadCsv(filename, rows) {
  const csv = rows.map((row) => row.map(safeCsvCell).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

async function requestJson(path, options = {}) {
  const token = localStorage.getItem("token");
  const headers = options.body instanceof FormData
    ? { ...(options.headers || {}) }
    : { "Content-Type": "application/json", ...(options.headers || {}) };

  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body && body.message) msg = body.message;
    } catch {}
    throw new Error(msg);
  }
  if (res.status === 204) return null;
  return await res.json();
}

const api = {
  async getDashboard() {
    if (USE_BACKEND) return requestJson("/dashboard");
    const data = readStore();
    return {
      user: data.user,
      stats: data.stats,
      performance: data.performance,
      requests: data.requests.slice(0, 4),
      activities: data.activities.slice(0, 4)
    };
  },

  async getRequests() {
    if (USE_BACKEND) return requestJson("/requests");
    return readStore().requests;
  },

  async updateRequestStatus(id, status) {
    if (!["Accepted", "Rejected"].includes(status)) {
      throw new Error("Invalid status");
    }
    if (USE_BACKEND) {
      return requestJson(`/requests/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify({ status })
      });
    }
    const data = readStore();
    const item = data.requests.find((r) => String(r.id) === String(id));
    if (!item) throw new Error("Request not found");
    if (item.status !== "Pending") throw new Error("Only pending requests can be updated");
    item.status = status;
    data.activities.unshift(`Request ${status.toLowerCase()}: ${item.client}`);
    writeStore(data);
    return data.requests;
  },

  async getChats() {
    if (USE_BACKEND) return requestJson("/chats");
    return readStore().chats;
  },

  async sendMessage(chatId, text, file = null) {
    const check = validateMessage(text, file);
    if (!check.valid) throw new Error(check.error);

    if (file) {
      const fileCheck = validateChatFile(file);
      if (!fileCheck.valid) throw new Error(fileCheck.error);
    }

    if (USE_BACKEND) {
      if (file) {
        const formData = new FormData();
        formData.append("text", check.text);
        formData.append("attachment", file);
        return requestJson(`/chats/${encodeURIComponent(chatId)}/messages`, {
          method: "POST",
          body: formData
        });
      }
      return requestJson(`/chats/${encodeURIComponent(chatId)}/messages`, {
        method: "POST",
        body: JSON.stringify({ text: check.text })
      });
    }

    const data = readStore();
    const chat = data.chats.find((c) => String(c.id) === String(chatId));
    if (!chat) throw new Error("Conversation not found");
    const displayText = file
      ? (check.text ? `${check.text} [Attachment: ${file.name}]` : `[Attachment: ${file.name}]`)
      : check.text;
    chat.messages.push({ from: "broker", text: displayText });
    chat.preview = displayText;
    writeStore(data);
    return chat;
  },

  async getListings() {
    if (USE_BACKEND) return requestJson("/listings");
    return readStore().listings;
  },

  async addListing(rawListing) {
    const check = validateListing(rawListing);
    if (!check.valid) {
      const firstErr = Object.values(check.errors)[0];
      throw new Error(firstErr || "Invalid listing data");
    }
    if (USE_BACKEND) {
      return requestJson("/listings", {
        method: "POST",
        body: JSON.stringify(check.data)
      });
    }
    const data = readStore();
    const today = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
    const newItem = {
      id: Date.now(),
      listed: today,
      ...check.data
    };
    data.listings.unshift(newItem);
    data.stats.totalListings = safeNumber(data.stats.totalListings) + 1;
    data.activities.unshift(`Listing added: ${newItem.property}`);
    writeStore(data);
    return newItem;
  },

  async updateListing(id, rawListing) {
    const check = validateListing(rawListing);
    if (!check.valid) {
      const firstErr = Object.values(check.errors)[0];
      throw new Error(firstErr || "Invalid listing data");
    }
    if (USE_BACKEND) {
      return requestJson(`/listings/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(check.data)
      });
    }
    const data = readStore();
    const item = data.listings.find((l) => String(l.id) === String(id));
    if (!item) throw new Error("Listing not found");
    if (item.status === "Sold") throw new Error("Sold listings cannot be edited");
    Object.assign(item, check.data);
    data.activities.unshift(`Listing updated: ${item.property}`);
    writeStore(data);
    return item;
  },

  async getCommissions() {
    if (USE_BACKEND) return requestJson("/commissions");
    return readStore().commissions;
  }
};