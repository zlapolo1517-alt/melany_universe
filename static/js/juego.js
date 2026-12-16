document.addEventListener("DOMContentLoaded", () => {
  const TARGET_WINS = 3;
  const ACHIEVEMENT_KEY = "melany_achievement_ring_2";
  const MOVES = ["piedra", "papel", "tijera"];
  const MOVE_LABELS = {
    piedra: "🪨 PIEDRA",
    papel: "📄 PAPEL",
    tijera: "✂️ TIJERA"
  };

  const startMatchBtn = document.getElementById("startMatchBtn");
  const buttons = Array.from(document.querySelectorAll("[data-move]"));
  const playerWinsEl = document.getElementById("playerWins");
  const rivalWinsEl = document.getElementById("rivalWins");
  const drawsCountEl = document.getElementById("drawsCount");
  const playerSprite = document.getElementById("playerSprite");
  const rivalSprite = document.getElementById("rivalSprite");
  const playerPickBadge = document.getElementById("playerPickBadge");
  const rivalPickBadge = document.getElementById("rivalPickBadge");
  const roundResultText = document.getElementById("roundResultText");
  const resetMatchBtn = document.getElementById("resetMatchBtn");
  const fragmentPrompt = document.getElementById("gameFragmentPrompt");
  const collectBtn = document.getElementById("collectGameFragmentBtn");
  const achievementBox = document.getElementById("gameAchievementBox");
  const gameStatusEl = document.getElementById("gameFragmentStatus");

  let playerWins = 0;
  let rivalWins = 0;
  let draws = 0;
  let matchStarted = false;
  let matchOver = false;

  function triggerAnim(el, className) {
    if (!el) return;
    el.classList.remove("anim-strike", "anim-hit", "anim-draw");
    void el.offsetWidth;
    el.classList.add(className);
    setTimeout(() => el.classList.remove(className), 480);
  }

  function syncGameStatus() {
    const unlocked = localStorage.getItem(ACHIEVEMENT_KEY) === "unlocked" ||
      (window.MelanyRing && window.MelanyRing.getParts().includes(2));
    if (gameStatusEl) {
      gameStatusEl.textContent = unlocked ? "DESBLOQUEADO" : "POR DESBLOQUEAR";
      gameStatusEl.classList.toggle("pink", Boolean(unlocked));
    }
    if (unlocked && achievementBox) {
      achievementBox.style.display = "block";
    }
  }

  function getOutcome(pMove, rMove) {
    if (pMove === rMove) return "draw";
    if (
      (pMove === "piedra" && rMove === "tijera") ||
      (pMove === "papel" && rMove === "piedra") ||
      (pMove === "tijera" && rMove === "papel")
    ) {
      return "win";
    }
    return "lose";
  }

  function updateHud() {
    if (playerWinsEl) playerWinsEl.textContent = String(playerWins);
    if (rivalWinsEl) rivalWinsEl.textContent = String(rivalWins);
    if (drawsCountEl) drawsCountEl.textContent = String(draws);
  }

  function setMovesEnabled(enabled) {
    buttons.forEach((btn) => {
      btn.disabled = !enabled;
    });
  }

  function startMatch() {
    playerWins = 0;
    rivalWins = 0;
    draws = 0;
    matchStarted = true;
    matchOver = false;

    if (playerPickBadge) playerPickBadge.textContent = "?";
    if (rivalPickBadge) rivalPickBadge.textContent = "?";
    if (roundResultText) roundResultText.textContent = "¡DUELO INICIADO! ELIGE TU JUGADA";
    if (startMatchBtn) startMatchBtn.style.display = "none";
    if (resetMatchBtn) resetMatchBtn.style.display = "none";
    if (fragmentPrompt) fragmentPrompt.style.display = "none";

    updateHud();
    setMovesEnabled(true);
  }

  function finishMatch(won) {
    matchOver = true;
    matchStarted = false;
    setMovesEnabled(false);
    if (resetMatchBtn) resetMatchBtn.style.display = "inline-block";

    if (won) {
      if (roundResultText) roundResultText.textContent = "¡FIN DEL DUELO! GANASTE 3 RONDAS";
      const alreadyCollected = localStorage.getItem(ACHIEVEMENT_KEY) === "unlocked";
      if (alreadyCollected) {
        if (window.MelanyRing) window.MelanyRing.unlockPart(2);
        syncGameStatus();
      } else if (fragmentPrompt) {
        fragmentPrompt.style.display = "block";
      }
    } else {
      if (roundResultText) roundResultText.textContent = "FIN DEL DUELO: EL NOVA GANÓ";
    }
  }

  function playRound(playerMove) {
    if (!matchStarted || matchOver) return;
    const rivalMove = MOVES[Math.floor(Math.random() * MOVES.length)];
    const outcome = getOutcome(playerMove, rivalMove);

    if (playerPickBadge) playerPickBadge.textContent = MOVE_LABELS[playerMove];
    if (rivalPickBadge) rivalPickBadge.textContent = MOVE_LABELS[rivalMove];

    if (outcome === "win") {
      playerWins += 1;
      triggerAnim(playerSprite, "anim-strike");
      triggerAnim(rivalSprite, "anim-hit");
      roundResultText.textContent = `¡PUNTO PARA TI! ${MOVE_LABELS[playerMove]} vence a ${MOVE_LABELS[rivalMove]}`;
    } else if (outcome === "lose") {
      rivalWins += 1;
      triggerAnim(rivalSprite, "anim-strike");
      triggerAnim(playerSprite, "anim-hit");
      roundResultText.textContent = `PUNTO DEL CONEJO (${MOVE_LABELS[rivalMove]} vence a ${MOVE_LABELS[playerMove]})`;
    } else {
      draws += 1;
      triggerAnim(playerSprite, "anim-draw");
      triggerAnim(rivalSprite, "anim-draw");
      roundResultText.textContent = `EMPATE (${MOVE_LABELS[playerMove]})`;
    }

    updateHud();

    if (playerWins >= TARGET_WINS) {
      finishMatch(true);
    } else if (rivalWins >= TARGET_WINS) {
      finishMatch(false);
    }
  }

  if (startMatchBtn) {
    startMatchBtn.addEventListener("click", startMatch);
  }

  if (resetMatchBtn) {
    resetMatchBtn.addEventListener("click", startMatch);
  }

  if (collectBtn) {
    collectBtn.addEventListener("click", () => {
      if (window.MelanyRing) {
        window.MelanyRing.unlockPart(2);
      }
      localStorage.setItem(ACHIEVEMENT_KEY, "unlocked");
      if (fragmentPrompt) fragmentPrompt.style.display = "none";
      if (achievementBox) achievementBox.style.display = "block";
      syncGameStatus();
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const move = btn.getAttribute("data-move");
      if (move) playRound(move);
    });
  });

  if (window.MelanyRing) {
    window.MelanyRing.renderAll();
  }
  updateHud();
  setMovesEnabled(false);
  syncGameStatus();
});
