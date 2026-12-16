// Pequeños destellos decorativos creados sin dependencias externas.
document.addEventListener("DOMContentLoaded", () => {
const layer = document.querySelector(".stars");
if (!layer) return;
for (let i = 0; i < 18; i++) {
const star = document.createElement("span");
star.textContent = i % 3 === 0 ? "✦" : "·";
star.style.cssText = `position:fixed;left:${(i * 37 + 9) % 97}%;top:${(i * 53 + 7) % 94}%;color:#ffe5fa;opacity:.5;pointer-events:none;z-index:-1;animation:float ${3 + (i % 4)}s steps(4) infinite;font-size:${12 + (i % 3) * 5}px`;
layer.appendChild(star);
}
});
