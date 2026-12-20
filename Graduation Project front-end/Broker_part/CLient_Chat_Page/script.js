let chats = [];
let activeChatId = null;
let selectedFile = null;

function setChatError(msg) {
  setFieldError("messageInput", "chatError", msg);
}

function clearFile() {
  selectedFile = null;
  document.getElementById("fileInput").value = "";
  document.getElementById("fileChip").classList.add("hidden");
  document.getElementById("fileName").textContent = "";
}

function renderConversations() {
  const term = cleanText(document.getElementById("chatSearch").value).toLowerCase();
  const list = document.getElementById("conversationList");
  list.textContent = "";

  const filtered = chats.filter(
    (c) =>
      String(c.client).toLowerCase().includes(term) ||
      String(c.preview).toLowerCase().includes(term)
  );

  if (!filtered.length) {
    const p = document.createElement("p");
    p.className = "empty-chats";
    p.textContent = "No conversations found";
    list.appendChild(p);
    return;
  }

  filtered.forEach((chat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = String(chat.id) === String(activeChatId) ? "conv-item active" : "conv-item";

    const av = document.createElement("div");
    av.className = "avatar";
    av.style.backgroundColor = chat.color || "#e3dcfb";
    av.textContent = chat.initials;

    const meta = document.createElement("div");
    meta.className = "conv-meta";
    const name = document.createElement("strong");
    name.textContent = chat.client;
    const preview = document.createElement("span");
    preview.textContent = chat.preview;
    meta.appendChild(name);
    meta.appendChild(preview);

    btn.appendChild(av);
    btn.appendChild(meta);
    btn.addEventListener("click", () => {
      activeChatId = chat.id;
      setChatError("");
      renderConversations();
      renderActiveChat();
    });

    list.appendChild(btn);
  });
}

function renderActiveChat() {
  const chat = chats.find((c) => String(c.id) === String(activeChatId));
  const av = document.getElementById("activeAvatar");
  const area = document.getElementById("messagesArea");

  if (!chat) {
    av.textContent = "-";
    document.getElementById("activeName").textContent = "No conversation selected";
    document.getElementById("activeSubtitle").textContent = "";
    area.textContent = "";
    return;
  }

  av.textContent = chat.initials;
  av.style.backgroundColor = chat.color || "#e3dcfb";
  document.getElementById("activeName").textContent = chat.client;
  document.getElementById("activeSubtitle").textContent = chat.preview;

  area.textContent = "";
  (chat.messages || []).forEach((msg) => {
    const div = document.createElement("div");
    div.className = msg.from === "client" ? "bubble client" : "bubble broker";
    div.textContent = msg.text;
    area.appendChild(div);
  });
  area.scrollTop = area.scrollHeight;
}

document.getElementById("chatSearch").addEventListener("input", renderConversations);

document.getElementById("messageInput").addEventListener("input", (e) => {
  document.getElementById("charCount").textContent = `${e.target.value.length}/500`;
  setChatError("");
});

document.getElementById("attachBtn").addEventListener("click", () => {
  document.getElementById("fileInput").click();
});

document.getElementById("fileInput").addEventListener("change", (e) => {
  const file = e.target.files[0] || null;
  if (!file) {
    clearFile();
    return;
  }
  const check = validateChatFile(file);
  if (!check.valid) {
    clearFile();
    setChatError(check.error);
    return;
  }
  selectedFile = file;
  document.getElementById("fileName").textContent = file.name;
  document.getElementById("fileChip").classList.remove("hidden");
  setChatError("");
});

document.getElementById("removeFileBtn").addEventListener("click", clearFile);

document.getElementById("chatForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  setChatError("");
  const input = document.getElementById("messageInput");
  if (!activeChatId) {
    setChatError("Select a conversation first");
    return;
  }

  const check = validateMessage(input.value, selectedFile);
  if (!check.valid) {
    setChatError(check.error);
    return;
  }

  const sendBtn = document.getElementById("sendBtn");
  sendBtn.disabled = true;
  try {
    const updated = await api.sendMessage(activeChatId, check.text, selectedFile);
    const idx = chats.findIndex((c) => String(c.id) === String(activeChatId));
    if (idx !== -1 && updated) chats[idx] = updated;
    input.value = "";
    document.getElementById("charCount").textContent = "0/500";
    clearFile();
    renderConversations();
    renderActiveChat();
  } catch (err) {
    setChatError(err.message || "Could not send message");
  } finally {
    sendBtn.disabled = false;
  }
});

async function init() {
  try {
    const data = await api.getChats();
    chats = Array.isArray(data) ? data : [];
    activeChatId = chats.length ? chats[0].id : null;
    renderConversations();
    renderActiveChat();
    showPageError("");
  } catch (err) {
    showPageError(err.message || "Could not load conversations");
  }
}

init();