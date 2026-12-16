document.addEventListener("DOMContentLoaded", () => {
  const ACHIEVEMENT_KEY = "melany_achievement_ring_4";
  const revealButton = document.getElementById("revealButton");
  const replayButton = document.getElementById("replayButton");
  const film = document.getElementById("novaFilm");
  const caption = document.getElementById("filmCaption");
  const chapter = document.getElementById("filmChapter");
  const progress = document.getElementById("filmProgress");
  const rabbit = document.getElementById("filmRabbit");
  const cat = document.getElementById("filmCat");
  const music = document.getElementById("novaMusic");
  const musicNote = document.getElementById("musicNote");
  const surpriseMessage = document.getElementById("surpriseMessage");
  const collectBtn = document.getElementById("collectSurpriseFragmentBtn");
  const promptBox = document.getElementById("surpriseFragmentPrompt");
  const achievementBox = document.getElementById("surpriseAchievementBox");
  const statusEl = document.getElementById("surpriseFragmentStatus");
  const particlesContainer = document.getElementById("filmParticles");

  // Más escenarios (14 actos) sincronizados con la canción de 2:46
  // Nova = conejo rojo · Melany = gata verde
  const scenes = [
    ["ACTO I · UN UNIVERSO INFINITO",
     "En un universo lleno de estrellas, el conejo rojo llamado Nova caminaba solo. Todavía no sabía que su historia más bonita estaba a punto de comenzar.",
     []],

    ["ACTO II · LA PRIMERA LUZ",
     "Una noche, entre millones de luces, una brillaba diferente. No era una estrella cualquiera… era alguien especial.",
     ["show-sparkles"]],

    ["ACTO III · EL NOMBRE DE ESA LUZ",
     "Esa luz tenía nombre: Melany. La gata verde espacial que iluminó el cielo de Nova para siempre.",
     ["show-sparkles", "show-heart"]],

    ["ACTO IV · EL PRIMER LATIDO",
     "Cuando Nova la vio, algo en su pecho se iluminó. Desde ese instante, cada momento empezó a tener un brillo distinto.",
     ["show-heart"]],

    ["ACTO V · NOVA APARECE",
     "Nova, el conejo rojo, dio un paso al frente. Descubrió que no necesitaba todos los tesoros del universo… porque el más grande acababa de aparecer.",
     ["show-rabbit"]],

    ["ACTO VI · MELANY ENTRA EN ESCENA",
     "Y entonces apareció ella: Melany. Con su traje espacial y su corazón brillante, trajo consigo risas, mensajes y magia.",
     ["show-rabbit", "show-cat"]],

    ["ACTO VII · PEQUEÑOS DETALLES",
     "Una conversación, una risa, un abrazo imaginado, un mensaje inesperado… los detalles fueron formando su constelación favorita.",
     ["show-rabbit", "show-cat", "show-sparkles"]],

    ["ACTO VIII · RISAS ENTRE ESTRELLAS",
     "Cada risa compartida se convertía en una estrella más. Nova y Melany empezaron a dibujar su propio cielo.",
     ["show-rabbit", "show-cat", "show-sparkles"]],

    ["ACTO IX · UNA ROSA PARA TI",
     "Si Nova pudiera guardar un instante para siempre, elegiría uno en el que Melany estuviera sonriendo. Por eso le llevó una rosa.",
     ["show-rabbit", "show-cat", "show-rose"]],

    ["ACTO X · EL TEATRO DEL CORAZÓN",
     "Nova preparó este teatro secreto solo para ella. No tenía oro ni diamantes: tenía recuerdos, ilusión y todo el cariño del mundo.",
     ["show-rabbit", "show-cat", "show-rose", "show-sparkles"]],

    ["ACTO XI · LA PROMESA",
     "No prometo que todos los días sean perfectos. Prometo seguir aprendiendo, escuchando, cuidando lo que construimos y elegirte con sinceridad.",
     ["show-rabbit", "show-cat", "show-rose", "show-heart"]],

    ["ACTO XII · BAJO LAS MISMAS ESTRELLAS",
     "Aunque el universo sea infinito, Nova siempre encontrará el camino de vuelta a donde está Melany.",
     ["show-rabbit", "show-cat", "show-heart", "show-sparkles"]],

    ["ACTO XIII · MI UNIVERSO ERES TÚ",
     "De todos los lugares que existen, hay uno al que Nova siempre querrá volver: ese pequeño lugar donde puede compartir la vida contigo.",
     ["show-rabbit", "show-cat", "show-rose", "show-heart", "show-sparkles"]],

    ["ACTO FINAL · PARA MELANY, CON AMOR",
     "Melany: si este universo pudiera hablar, repetiría una y otra vez lo mismo. Nova te ama. Y entre todas las estrellas, te volvería a elegir a ti.",
     ["show-rabbit", "show-cat", "show-rose", "show-heart", "show-sparkles"]]
  ];

  let timers = [];
  let running = false;
  let finished = false;

  // Duración exacta de la canción: 2:46 = 166 segundos
  const duration = 166000;

  function clearStoryTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function createParticles() {
    if (!particlesContainer) return;
    particlesContainer.innerHTML = "";
    for (let i = 0; i < 24; i++) {
      const p = document.createElement("div");
      p.className = "film-particle";
      p.style.left = `${Math.random() * 100}%`;
      p.style.bottom = `${8 + Math.random() * 50}%`;
      p.style.animationDelay = `${Math.random() * 6}s`;
      p.style.animationDuration = `${5 + Math.random() * 5}s`;
      p.style.background = ["#ffb6e0", "#ffe8a8", "#9be8ff", "#c7ffdc", "#ff9bd6"][i % 5];
      particlesContainer.appendChild(p);
    }
  }

  function syncSurpriseStatus() {
    const unlocked = localStorage.getItem(ACHIEVEMENT_KEY) === "unlocked" ||
      (window.MelanyRing && window.MelanyRing.getParts().includes(4));
    if (statusEl) {
      statusEl.textContent = unlocked ? "DESBLOQUEADO" : "POR DESBLOQUEAR";
      statusEl.classList.toggle("pink", Boolean(unlocked));
    }
    if (unlocked) {
      surpriseMessage.hidden = false;
      if (promptBox) promptBox.style.display = "none";
      if (achievementBox) achievementBox.style.display = "block";
    }
  }

  function showScene(index) {
    const scene = scenes[index];
    if (!scene) return;

    chapter.textContent = scene[0];

    // Transición más fluida del texto
    caption.style.opacity = "0";
    caption.style.transform = "translateY(8px)";
    setTimeout(() => {
      caption.textContent = scene[1];
      caption.style.opacity = "1";
      caption.style.transform = "translateY(0)";
    }, 380);

    // Quitar clases anteriores con suavidad
    film.classList.remove(
      "show-rabbit", "show-cat", "show-rose", "show-heart", "show-sparkles"
    );
    rabbit.classList.remove("bounce", "wave");
    cat.classList.remove("float", "happy");

    // Pequeño delay para que la salida sea más fluida
    setTimeout(() => {
      scene[2].forEach(className => film.classList.add(className));

      if (scene[2].includes("show-rabbit")) {
        rabbit.classList.add(index >= 10 ? "wave" : "bounce");
      }
      if (scene[2].includes("show-cat")) {
        cat.classList.add(index >= 11 ? "happy" : "float");
      }
    }, 180);

    progress.style.width = `${((index + 1) / scenes.length) * 100}%`;
  }

  function finishStory() {
    running = false;
    finished = true;
    film.classList.add(
      "is-playing", "show-rabbit", "show-cat",
      "show-rose", "show-heart", "show-sparkles"
    );
    rabbit.classList.remove("bounce");
    rabbit.classList.add("wave");
    cat.classList.remove("float");
    cat.classList.add("happy");

    chapter.textContent = "GRACIAS POR SER PARTE DE MI UNIVERSO";
    caption.style.opacity = "0";
    setTimeout(() => {
      caption.textContent =
        "Esta historia termina aquí, pero todo lo bonito que Nova siente por ti sigue escribiéndose cada día. Te amo, Melany. ♡";
      caption.style.opacity = "1";
    }, 300);

    progress.style.width = "100%";
    surpriseMessage.hidden = false;
    revealButton.hidden = true;
    replayButton.hidden = false;
    musicNote.textContent = "♫ Puedes seguir escuchando la canción o volver a ver la historia.";
  }

  async function startStory() {
    clearStoryTimers();
    running = true;
    finished = false;

    film.classList.add("is-playing");
    film.classList.remove(
      "show-rabbit", "show-cat", "show-rose", "show-heart", "show-sparkles"
    );
    rabbit.classList.remove("bounce", "wave");
    cat.classList.remove("float", "happy");

    surpriseMessage.hidden = true;
    revealButton.disabled = true;
    revealButton.textContent = "La función ha comenzado…";
    replayButton.hidden = true;
    musicNote.textContent = "♫ Reproduciendo la canción de nuestro teatro…";

    createParticles();

    music.currentTime = 0;
    try {
      await music.play();
    } catch (error) {
      musicNote.textContent =
        "♫ El navegador bloqueó la música. Pulsa reproducir en el control de audio.";
    }

    const sceneLength = duration / scenes.length;
    scenes.forEach((_, index) => {
      timers.push(setTimeout(() => showScene(index), index * sceneLength));
    });
    timers.push(setTimeout(finishStory, duration));
  }

  function syncMusicEnd() {
    if (music.ended) {
      musicNote.textContent =
        "♫ La canción terminó. Puedes volver a escucharla cuando quieras.";
    }
  }

  if (revealButton) revealButton.addEventListener("click", startStory);
  if (replayButton) replayButton.addEventListener("click", startStory);
  if (music) music.addEventListener("ended", syncMusicEnd);

  if (collectBtn) {
    collectBtn.addEventListener("click", () => {
      if (window.MelanyRing) window.MelanyRing.unlockPart(4);
      localStorage.setItem(ACHIEVEMENT_KEY, "unlocked");
      syncSurpriseStatus();
    });
  }

  if (window.MelanyRing) window.MelanyRing.renderAll();
  syncSurpriseStatus();
});
