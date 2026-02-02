let game = {
  score: 0,
  clickPower: 1,
  autoPower: 0,
  currencyName: "scripts",
  skin: "default",
  items: {
    cursor: { id: "cursor", nameTemplate: "Cursor Automático", type: "auto", baseCost: 15, count: 0, power: 1, desc: "Clica 1 vez por segundo." },
    clicker: { id: "clicker", nameTemplate: "Mouse Melhorado", type: "click", baseCost: 50, count: 0, power: 1, desc: "Aumenta clique manual em +1." },
    farm: { id: "farm", nameTemplate: "Plantação de {currency}", type: "auto", baseCost: 500, count: 0, power: 5, desc: "Produz 5 por segundo." },
    factory: { id: "factory", nameTemplate: "Fábrica de {currency}", type: "auto", baseCost: 2000, count: 0, power: 20, desc: "Produz 20 por segundo." },
    workshop: { id: "workshop", nameTemplate: "Oficina de {currency}", type: "auto", baseCost: 10000, count: 0, power: 50, desc: "Produz 50 por segundo." },
    hub: { id: "hub", nameTemplate: "Central de {currency}", type: "auto", baseCost: 50000, count: 0, power: 100, desc: "Produz 100 por segundo." },
    server: { id: "server", nameTemplate: "Servidor de {currency}", type: "auto", baseCost: 200000, count: 0, power: 250, desc: "Produz 250 por segundo." },
    gloves: { id: "gloves", nameTemplate: "Luvas Pro", type: "click", baseCost: 200, count: 0, power: 2, desc: "Aumenta clique manual em +2." },
    crit: { id: "crit", nameTemplate: "Clique Crítico", type: "click", baseCost: 1000, count: 0, power: 5, desc: "Aumenta clique manual em +5." }
  }
};

const countEl = document.getElementById("count");
const mpsEl = document.getElementById("mps");
const scriptButton = document.getElementById("scriptButton");
const shopContainer = document.getElementById("shop-items");
const currencyLabelEl = document.getElementById("currency-label");
const skinsContainer = document.getElementById("skins-list");
const centerIconEl = document.getElementById("center-icon");
const hintEl = document.getElementById("hint");
const bgSceneEl = document.getElementById("bg-scene");
const bgIconsEl = document.getElementById("bg-icons");

const skins = [
  { id: "default", name: "Padrão", currency: "scripts", icon: "script", theme: { accent: "#58a6ff", accent2: "#79c0ff", panel: "#161b22" } },
  { id: "vitor", name: "Vitor", currency: "discórdia", icon: "discussion", theme: { accent: "#f59e0b", accent2: "#fbbf24", panel: "#1a1722" } },
  { id: "sky", name: "Sky", currency: "brigas", icon: "exclamation", theme: { accent: "#22d3ee", accent2: "#06b6d4", panel: "#102027" } },
  { id: "reven", name: "Reven", currency: "hipocrisias", icon: "angry", theme: { accent: "#ef4444", accent2: "#f87171", panel: "#1f0f12" } },
  { id: "frosty", name: "Frosty", currency: "Preconceitos", icon: "message", theme: { accent: "#60a5fa", accent2: "#93c5fd", panel: "#0f172a" } },
  { id: "nerd", name: "Nerd", currency: "gore", icon: "blood", theme: { accent: "#dc2626", accent2: "#ef4444", panel: "#1a0f13" } },
  { id: "iori", name: "Iori", currency: "escuridão", icon: "punch-dark", theme: { accent: "#9333ea", accent2: "#a855f7", panel: "#0e0a1f" } },
  { id: "neco", name: "Neco", currency: "musgo", icon: "moss", theme: { accent: "#16a34a", accent2: "#22c55e", panel: "#0b1f17" } }
];

function getIconSvg(kind) {
  if (kind === "discussion") return '<svg class="script-icon" viewBox="0 0 64 64"><path d="M8 14h36a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H28l-12 8v-8H8a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6z" fill="#1f2937" stroke="var(--accent)" stroke-width="3"/><circle cx="20" cy="32" r="3" fill="var(--accent)"/><circle cx="30" cy="32" r="3" fill="var(--accent)"/><circle cx="40" cy="32" r="3" fill="var(--accent)"/></svg>';
  if (kind === "exclamation") return '<svg class="script-icon" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#0b1320" stroke="var(--accent)" stroke-width="4"/><rect x="30" y="16" width="4" height="26" rx="2" fill="var(--accent)"/><rect x="30" y="44" width="4" height="8" rx="2" fill="var(--accent)"/></svg>';
  if (kind === "angry") return '<svg class="script-icon" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#210c0f" stroke="var(--accent)" stroke-width="4"/><path d="M20 24l8 4M44 24l-8 4" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/><path d="M22 44c6-6 14-6 20 0" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
  if (kind === "message") return '<svg class="script-icon" viewBox="0 0 64 64"><rect x="8" y="14" width="48" height="32" rx="6" fill="#0b1320" stroke="var(--accent)" stroke-width="3"/><path d="M16 30h32M16 24h20" stroke="var(--accent-hover)" stroke-width="3" stroke-linecap="round"/><path d="M24 46l8-6 8 6" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
  if (kind === "blood") return '<svg class="script-icon" viewBox="0 0 64 64"><path d="M32 10c8 12 14 18 14 26a14 14 0 0 1-28 0c0-8 6-14 14-26z" fill="#7f1d1d" stroke="var(--accent)" stroke-width="4"/><circle cx="32" cy="42" r="6" fill="var(--accent-hover)"/></svg>';
  if (kind === "punch-dark") return '<div class="emoji-icon">🤜🏿</div>';
  if (kind === "moss") return '<svg class="script-icon" viewBox="0 0 64 64"><path d="M20 40c-2-8 6-18 12-22s16 2 14 12-10 18-20 18-6-6-6-8z" fill="#14532d" stroke="var(--accent)" stroke-width="3"/><circle cx="36" cy="36" r="2" fill="#22c55e"/><circle cx="28" cy="30" r="2" fill="#22c55e"/><circle cx="32" cy="42" r="2" fill="#22c55e"/></svg>';
  return '<svg class="script-icon" viewBox="0 0 64 64"><path d="M14 6h26l10 10v34a8 8 0 0 1-8 8H14a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z" fill="#111827" stroke="var(--accent)" stroke-width="3"/><path d="M22 36l-8 8m8-8l-8-8" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 28l12 8-12 8" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

function applyTheme(theme) {
  const root = document.documentElement;
  if (theme.accent) root.style.setProperty("--accent", theme.accent);
  if (theme.accent2) root.style.setProperty("--accent-hover", theme.accent2);
  if (theme.panel) root.style.setProperty("--panel", theme.panel);
}

function applySkin(id) {
  const s = skins.find(x => x.id === id) || skins[0];
  game.skin = s.id;
  game.currencyName = s.currency;
  centerIconEl.innerHTML = getIconSvg(s.icon);
  applyTheme(s.theme);
  renderShop();
  updateUI();
}

function addScore(amount) {
  game.score += amount;
  updateUI();
}

function getCost(item) {
  return Math.floor(item.baseCost * Math.pow(1.15, item.count));
}

function buyItem(itemId) {
  const item = game.items[itemId];
  const cost = getCost(item);
  if (game.score >= cost) {
    game.score -= cost;
    item.count++;
    if (item.type === "auto") game.autoPower += item.power;
    else if (item.type === "click") game.clickPower += item.power;
    addBackgroundIconForItem(itemId);
    renderShop();
    updateUI();
  }
}

scriptButton.addEventListener("click", (e) => {
  addScore(game.clickPower);
  scriptButton.classList.remove("clicked");
  void scriptButton.offsetWidth;
  scriptButton.classList.add("clicked");
  showFloatingText(e.clientX, e.clientY, `+${game.clickPower}`);
});

function showFloatingText(x, y, text) {
  const el = document.createElement("div");
  el.textContent = text;
  el.style.position = "fixed";
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.pointerEvents = "none";
  el.style.color = "#fff";
  el.style.fontWeight = "bold";
  el.style.fontSize = "20px";
  el.style.transition = "all 0.8s ease-out";
  el.style.transform = "translate(-50%, -50%)";
  el.style.zIndex = "1000";
  document.body.appendChild(el);
  requestAnimationFrame(() => {
    el.style.transform = "translate(-50%, -150%)";
    el.style.opacity = "0";
  });
  setTimeout(() => el.remove(), 800);
}

setInterval(() => {
  if (game.autoPower > 0) addScore(game.autoPower / 10);
}, 100);

function updateUI() {
  countEl.textContent = Math.floor(game.score).toLocaleString();
  mpsEl.textContent = game.autoPower.toLocaleString();
  currencyLabelEl.textContent = game.currencyName;
  if (hintEl) hintEl.textContent = "Clique para ganhar " + game.currencyName;
  shopContainer.querySelectorAll(".shop-item").forEach(el => {
    const id = el.dataset.id;
    const item = game.items[id];
    const cost = getCost(item);
    if (game.score >= cost) el.classList.remove("disabled");
    else el.classList.add("disabled");
  });
  if (game.score > 0) {
    countEl.classList.remove("bump");
    void countEl.offsetWidth;
  }
}

function renderShop() {
  shopContainer.innerHTML = "";
  Object.values(game.items).forEach(item => {
    const cost = getCost(item);
    const el = document.createElement("div");
    el.className = `shop-item ${game.score < cost ? "disabled" : ""}`;
    el.dataset.id = item.id;
    const displayName = (item.nameTemplate || item.name || "").replace("{currency}", game.currencyName);
    el.innerHTML = `
      <div class="item-header">
        <span class="item-name">${displayName}</span>
        <span class="item-cost">${cost.toLocaleString()} ${game.currencyName}</span>
      </div>
      <div class="item-desc">${item.desc}</div>
      <div class="item-count">Possui: ${item.count}</div>
    `;
    el.addEventListener("click", () => buyItem(item.id));
    shopContainer.appendChild(el);
  });
}

function renderSkins() {
  skinsContainer.innerHTML = "";
  skins.forEach(s => {
    const el = document.createElement("div");
    el.className = "shop-item";
    el.dataset.id = s.id;
    el.innerHTML = `
      <div class="item-header">
        <span class="item-name">${s.name}</span>
        <span class="item-cost">${s.currency}</span>
      </div>
    `;
    el.addEventListener("click", () => applySkin(s.id));
    skinsContainer.appendChild(el);
  });
}

function addBackgroundIconForItem(itemId) {
  const container = bgIconsEl || bgSceneEl;
  if (!container) return;
  const MAX_ICONS = 24;
  while (container.childElementCount >= MAX_ICONS) {
    container.removeChild(container.firstElementChild);
  }
  const icon = document.createElement("div");
  icon.className = "bg-icon";
  const lanes = ["left", "mid-left", "mid-right", "right"];
  icon.classList.add(lanes[Math.floor(Math.random() * lanes.length)]);
  if (Math.random() > 0.6) icon.classList.add(Math.random() > 0.5 ? "small" : "large");
  icon.style.bottom = Math.floor(Math.random() * 40) + "%";
  const inner = document.createElement("div");
  inner.className = "bg-icon-inner";
  inner.innerHTML = getBgIconSvg(itemId);
  inner.classList.add("spawn");
  const rot = (Math.random() * 16 - 8).toFixed(2) + "deg";
  const dur = (Math.random() * 4 + 5).toFixed(2) + "s";
  icon.style.setProperty("--rot", rot);
  icon.style.setProperty("--dur", dur);
  if (Math.random() > 0.5) icon.style.setProperty("--pulseDur", (Math.random() * 3 + 3).toFixed(2) + "s");
  icon.appendChild(inner);
  container.appendChild(icon);
}

function getBgIconSvg(kind) {
  if (kind === "farm") return '<svg viewBox="0 0 64 64"><path class="fill glow" d="M8 48h48v8H8z"/><path class="stroke" d="M16 44l6-8 6 8M34 44l6-8 6 8" fill="none" stroke-width="3"/><circle class="fill" cx="22" cy="36" r="2"/><circle class="fill" cx="40" cy="36" r="2"/></svg>';
  if (kind === "factory") return '<svg viewBox="0 0 64 64"><rect class="fill glow" x="10" y="34" width="44" height="22" rx="2"/><path class="stroke" d="M10 34l12-6 8 6 12-8 12 10" fill="none" stroke-width="3"/><rect x="18" y="40" width="6" height="8" fill="#0b0f16"/><circle class="fill" cx="48" cy="28" r="3"/><circle class="fill" cx="52" cy="24" r="2"/></svg>';
  if (kind === "workshop") return '<svg viewBox="0 0 64 64"><circle class="stroke glow" cx="24" cy="44" r="10" fill="none" stroke-width="3"/><path class="stroke" d="M24 34v6M24 44h6" stroke-width="3"/><rect class="fill" x="34" y="36" width="20" height="12" rx="3"/></svg>';
  if (kind === "hub") return '<svg viewBox="0 0 64 64"><circle class="fill glow" cx="20" cy="36" r="3"/><circle class="fill glow" cx="44" cy="36" r="3"/><circle class="fill" cx="32" cy="46" r="3"/><path class="stroke" d="M20 36l12 10 12-10" fill="none" stroke-width="3"/></svg>';
  if (kind === "server") return '<svg viewBox="0 0 64 64"><rect class="stroke glow" x="20" y="28" width="24" height="26" rx="2" fill="none" stroke-width="3"/><circle class="fill" cx="26" cy="34" r="2"/><circle class="fill" cx="34" cy="34" r="2"/><circle class="fill" cx="42" cy="34" r="2"/></svg>';
  if (kind === "cursor") return '<svg viewBox="0 0 64 64"><path class="stroke glow" d="M18 18l28 14-14 4 4 14-18-28z" fill="none" stroke-width="3"/></svg>';
  if (kind === "clicker") return '<svg viewBox="0 0 64 64"><path class="stroke glow" d="M22 24c6-6 14-6 20 0" fill="none" stroke-width="3"/><path class="stroke" d="M24 44c6-6 14-6 20 0" fill="none" stroke-width="3"/></svg>';
  if (kind === "gloves") return '<svg viewBox="0 0 64 64"><path class="stroke glow" d="M18 38c6-10 16-14 24-10" fill="none" stroke-width="3"/><rect class="fill" x="18" y="42" width="14" height="8" rx="2"/></svg>';
  if (kind === "crit") return '<svg viewBox="0 0 64 64"><path class="fill glow" d="M32 18l6 12 14 2-10 10 2 14-12-6-12 6 2-14-10-10 14-2z"/></svg>';
  return '<svg viewBox="0 0 64 64"><rect class="fill" x="20" y="40" width="24" height="12"/></svg>';
}

renderShop();
renderSkins();
applySkin("default");
updateUI();

window.addEventListener("mousemove", (e) => {
  const root = document.documentElement;
  root.style.setProperty("--mx", e.clientX + "px");
  root.style.setProperty("--my", e.clientY + "px");
});
