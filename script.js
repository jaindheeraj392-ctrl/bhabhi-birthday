
/* ==========================================
   SHIPRA BHABHI BIRTHDAY WEBSITE
   Complete JavaScript
   ========================================== */

"use strict";

/* ==========================================
   1. FLOWER PETALS ANIMATION
   ========================================== */

function petals(count = 25) {
  const symbols = ["🌸", "🌷", "💗", "✨", "🌺"];

  for (let i = 0; i < count; i++) {
    const petal = document.createElement("div");

    petal.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    petal.style.position = "fixed";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.top = "-35px";
    petal.style.fontSize = (15 + Math.random() * 18) + "px";
    petal.style.pointerEvents = "none";
    petal.style.zIndex = "99999";
    petal.style.transition =
      "transform 4s linear, opacity 4s ease";

    document.body.appendChild(petal);

    requestAnimationFrame(() => {
      petal.style.transform =
        `translate(${Math.random() * 100 - 50}px, 110vh) rotate(${Math.random() * 720}deg)`;
      petal.style.opacity = "0";
    });

    setTimeout(() => petal.remove(), 4200);
  }
}


/* ==========================================
   2. GIFT BOX REVEAL
   ========================================== */

function revealGift() {
  const gift = document.querySelector(".gift-box");
  const teddy = document.querySelector(".teddy");
  const note = document.getElementById("gift-note");

  if (gift) {
    gift.classList.add("open");
  }

  if (teddy) {
    teddy.classList.add("show");
  }

  if (note) {
    note.classList.remove("hidden");
    note.hidden = false;
    note.style.setProperty("display", "block", "important");
    note.classList.add("show", "visible", "revealed");
  }

  petals(42);
}


/* ==========================================
   3. BIRTHDAY WISHES
   ========================================== */

const birthdayWishes = [
  "Aapki zindagi hamesha khushiyon se bhari rahe. 💗",

  "Aapki har muskurahat yun hi bani rahe. ✨",

  "Aapko dher saara pyaar, sukoon aur khushiyan milein. 🌷",

  "Aapke har sapne ko ek khoobsurat manzil mile. 💐",

  "Aap hamesha apno ke beech yun hi khush rahein. 🧸",

  "Aapki zindagi mein har din ek nayi khushi lekar aaye. 💕"
];

let currentWish = 0;
let jarOpened = false;
let wishRevealed = false;


/* ==========================================
   4. MAGICAL WISH JAR
   ========================================== */

function openWishJar() {
  const jar = document.getElementById("wish-jar");
  const paper = document.getElementById("wish-paper");
  const text = document.getElementById("wish-text");

  if (jarOpened) return;

  jarOpened = true;

  if (jar) {
    jar.classList.add("open");
  }

  if (text) {
    text.textContent = "A little note is waiting for you... 💌";
  }

  setTimeout(() => {
    if (paper) {
      paper.classList.add("show");
    }

    petals(18);
  }, 650);
}


function revealNextWish() {
  const paper = document.getElementById("wish-paper");
  const text = document.getElementById("wish-text");
  const button = document.getElementById("next-wish");
  const title = document.getElementById("paper-title");

  if (!jarOpened) {
    openWishJar();
    return;
  }

  if (!wishRevealed) {
    wishRevealed = true;
  }

  if (paper) {
    paper.classList.add("unfold");
  }

  if (title) {
    title.textContent = "A Wish For You 💗";
  }

  if (text) {
    text.classList.remove("show");

    text.textContent = birthdayWishes[currentWish];

    setTimeout(() => {
      text.classList.add("show");
    }, 100);
  }

  if (button) {
    button.style.display = "inline-block";
  }

  currentWish++;

  if (currentWish >= birthdayWishes.length) {
    currentWish = 0;
  }

  petals(12);
}


/* Old function name compatibility */

function nextWish() {
  revealNextWish();
}


/* ==========================================
   5. BIRTHDAY CAKE INTERACTION
   ========================================== */

let cakeTouched = false;

function blowCandles() {
  const cake = document.getElementById("cake");
  const note = document.getElementById("cake-note");

  if (cake) {
    cake.style.transform = "scale(1.15) rotate(-5deg)";

    setTimeout(() => {
      cake.style.transform = "scale(1)";
    }, 500);
  }

  if (note) {
    note.textContent =
      "May all your beautiful wishes come true, Shipra Bhabhi! 💗✨";
  }

  if (!cakeTouched) {
    cakeTouched = true;
    petals(30);
  }
}


/* ==========================================
   6. SECRET SURPRISE
   ========================================== */

function secret() {
  const message =
    document.getElementById("secret-message") ||
    document.getElementById("secretMessage") ||
    document.querySelector(".secret-message");

  if (message) {
    message.hidden = false;
    message.style.display = "block";
    message.classList.add("show", "visible");
  }

  petals(35);
}


/* ==========================================
   7. MUSIC PLAYER
   Music continues across page navigation
   ========================================== */

const MUSIC_FILE = "birthday-song.mp3";

const MUSIC_KEYS = {
  time: "shipraBirthdayMusicTime",
  playing: "shipraBirthdayMusicPlaying"
};

let birthdayAudio = null;
let musicButton = null;
let musicRestoreTime = 0;


function safeGet(key) {
  try {
    return sessionStorage.getItem(key);
  } catch (error) {
    return null;
  }
}


function safeSet(key, value) {
  try {
    sessionStorage.setItem(key, value);
  } catch (error) {
    // Storage may be unavailable.
  }
}


function saveMusicProgress() {
  if (!birthdayAudio) return;

  if (
    Number.isFinite(birthdayAudio.currentTime) &&
    birthdayAudio.currentTime >= 0
  ) {
    safeSet(
      MUSIC_KEYS.time,
      String(birthdayAudio.currentTime)
    );
  }

  safeSet(
    MUSIC_KEYS.playing,
    birthdayAudio.paused ? "false" : "true"
  );
}


function updateMusicButton() {
  if (!musicButton || !birthdayAudio) return;

  if (birthdayAudio.paused) {
    musicButton.textContent = "♫ Play Music";
    musicButton.setAttribute("aria-label", "Play birthday music");
  } else {
    musicButton.textContent = "♫ Pause Music";
    musicButton.setAttribute("aria-label", "Pause birthday music");
  }
}


function playBirthdayMusic() {
  if (!birthdayAudio) return;

  birthdayAudio.play()
    .then(() => {
      safeSet(MUSIC_KEYS.playing, "true");
      updateMusicButton();
    })
    .catch(() => {
      safeSet(MUSIC_KEYS.playing, "false");
      updateMusicButton();
    });
}


function toggleBirthdayMusic() {
  if (!birthdayAudio) return;

  if (birthdayAudio.paused) {
    playBirthdayMusic();
  } else {
    birthdayAudio.pause();
    saveMusicProgress();
    updateMusicButton();
  }
}


function setupBirthdayMusic() {
  // Reuse an existing audio element, if present.
  birthdayAudio = document.querySelector("audio");

  if (!birthdayAudio) {
    birthdayAudio = document.createElement("audio");
    birthdayAudio.id = "birthday-audio";
    document.body.appendChild(birthdayAudio);
  }

  if (!birthdayAudio.getAttribute("src")) {
    birthdayAudio.src = MUSIC_FILE;
  }

  birthdayAudio.preload = "auto";

  // Restore saved song position.
  const savedTime = parseFloat(
    safeGet(MUSIC_KEYS.time) || "0"
  );

  musicRestoreTime =
    Number.isFinite(savedTime) && savedTime > 0
      ? savedTime
      : 0;

  birthdayAudio.addEventListener("loadedmetadata", () => {
    if (
      musicRestoreTime > 0 &&
      musicRestoreTime < birthdayAudio.duration
    ) {
      birthdayAudio.currentTime = musicRestoreTime;
    }

    musicRestoreTime = 0;
  });

  // Save progress while music plays.
  birthdayAudio.addEventListener(
    "timeupdate",
    saveMusicProgress
  );

  birthdayAudio.addEventListener(
    "play",
    updateMusicButton
  );

  birthdayAudio.addEventListener(
    "pause",
    updateMusicButton
  );

  birthdayAudio.addEventListener("ended", () => {
    safeSet(MUSIC_KEYS.playing, "false");
    safeSet(MUSIC_KEYS.time, "0");
    updateMusicButton();
  });

  // Reuse an existing music button if available.
  musicButton =
    document.getElementById("music-toggle") ||
    document.getElementById("musicButton") ||
    document.querySelector(".music-toggle") ||
    document.querySelector("[data-music-toggle]");

  // Create the button if the page doesn't already have one.
  if (!musicButton) {
    musicButton = document.createElement("button");
    musicButton.id = "music-toggle";
    musicButton.type = "button";

    musicButton.style.position = "fixed";
    musicButton.style.bottom = "20px";
    musicButton.style.right = "18px";
    musicButton.style.zIndex = "99999";
    musicButton.style.padding = "12px 18px";
    musicButton.style.border = "1px solid #e7c6dc";
    musicButton.style.borderRadius = "30px";
    musicButton.style.background = "#fff7fc";
    musicButton.style.color = "#98698d";
    musicButton.style.fontSize = "14px";
    musicButton.style.cursor = "pointer";
    musicButton.style.boxShadow =
      "0 5px 18px rgba(160,110,150,.18)";

    document.body.appendChild(musicButton);
  }

  musicButton.type = "button";

  musicButton.addEventListener(
    "click",
    toggleBirthdayMusic
  );

  updateMusicButton();

  // Continue playing if it was playing on the previous page.
  const shouldResume =
    safeGet(MUSIC_KEYS.playing) === "true";

  if (shouldResume) {
    const tryResume = () => {
      playBirthdayMusic();
    };

    if (birthdayAudio.readyState >= 1) {
      if (musicRestoreTime > 0) {
        birthdayAudio.currentTime = musicRestoreTime;
        musicRestoreTime = 0;
      }

      tryResume();
    } else {
      birthdayAudio.addEventListener(
        "loadedmetadata",
        tryResume,
        { once: true }
      );
    }
  }
}


/* ==========================================
   8. SAVE MUSIC WHEN PAGE CHANGES
   ========================================== */

window.addEventListener("pagehide", () => {
  saveMusicProgress();
});


document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    saveMusicProgress();
  }
});


/* ==========================================
   9. INITIALIZE WEBSITE
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  setupBirthdayMusic();
});
