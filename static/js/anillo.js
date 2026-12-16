window.MelanyRing = (function () {
const STORAGE_KEY = "melany_silver_ring_parts";

function getParts() {
try {
  const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  return Array.isArray(raw) ? raw.map(Number).filter((n) => n >= 1 && n <= 4) : [];
} catch (_) {
  return [];
}
}

function unlockPart(partNumber) {
const p = Number(partNumber);
if (p < 1 || p > 4) return getParts();
const current = new Set(getParts());
current.add(p);
const sorted = Array.from(current).sort((a, b) => a - b);
localStorage.setItem(STORAGE_KEY, JSON.stringify(sorted));
renderAll();
return sorted;
}

function buildRingSvg(parts) {
const has1 = parts.includes(1);
const has2 = parts.includes(2);
const has3 = parts.includes(3);
const has4 = parts.includes(4);

const c1 = has1 ? "#dce6f2" : "#261838";
const c1Hi = has1 ? "#ffffff" : "#1a1026";
const c2 = has2 ? "#c7d5e8" : "#261838";
const c2Hi = has2 ? "#eef5ff" : "#1a1026";
const c3 = has3 ? "#b3c4dc" : "#261838";
const c3Hi = has3 ? "#e2ecf8" : "#1a1026";
const c4 = has4 ? "#9fb3d1" : "#261838";
const c4Hi = has4 ? "#dbe6f5" : "#1a1026";
const gem = parts.length === 4 ? "#ff83c8" : has1 ? "#9be8ff" : "#261838";

return `
  <svg class="ring-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-label="Fragmentos reunidos">
    <rect x="10" y="2" width="4" height="2" fill="${gem}"/>
    <rect x="11" y="1" width="2" height="1" fill="#ffffff"/>

    <rect x="6" y="4" width="5" height="2" fill="${c1}"/>
    <rect x="4" y="6" width="2" height="5" fill="${c1}"/>
    <rect x="6" y="6" width="2" height="2" fill="${c1Hi}"/>

    <rect x="13" y="4" width="5" height="2" fill="${c2}"/>
    <rect x="18" y="6" width="2" height="5" fill="${c2}"/>
    <rect x="16" y="6" width="2" height="2" fill="${c2Hi}"/>

    <rect x="4" y="13" width="2" height="5" fill="${c3}"/>
    <rect x="6" y="18" width="5" height="2" fill="${c3}"/>
    <rect x="6" y="16" width="2" height="2" fill="${c3Hi}"/>

    <rect x="18" y="13" width="2" height="5" fill="${c4}"/>
    <rect x="13" y="18" width="5" height="2" fill="${c4}"/>
    <rect x="16" y="16" width="2" height="2" fill="${c4Hi}"/>
  </svg>
`;
}

function renderWidget(container) {
const parts = getParts();
const hasLetter = parts.includes(1);
const svgBox = container.querySelector("[data-ring-svg]");
const countEl = container.querySelector("[data-ring-count]");
const letterStatusEl = container.querySelector("[data-letter-status]");

if (svgBox) {
  svgBox.innerHTML = buildRingSvg(parts);
}
if (countEl) {
  countEl.textContent = `${parts.length} / 4`;
}
if (letterStatusEl) {
  letterStatusEl.textContent = hasLetter ? "DESBLOQUEADA" : "POR DESBLOQUEAR";
  letterStatusEl.classList.toggle("pink", hasLetter);
}
container.querySelectorAll("[data-ring-slot]").forEach((slot) => {
  const num = Number(slot.getAttribute("data-ring-slot"));
  slot.classList.toggle("active", parts.includes(num));
});
}

function renderAll() {
document.querySelectorAll("[data-ring-widget]").forEach(renderWidget);
}

document.addEventListener("DOMContentLoaded", renderAll);

return { getParts, unlockPart, renderAll };
})();
