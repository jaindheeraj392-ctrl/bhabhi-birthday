
/* SHIPRA BHABHI - COMPLETE BIRTHDAY WEBSITE SCRIPT */

(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  // FLOWER PETAL ANIMATION
  function petals(count = 34) {
    const layer = document.createElement("div");

    layer.style.cssText = `
      position:fixed;
      inset:0;
      overflow:hidden;
      pointer-events:none;
      z-index:9999;
    `;

    const flowers = ["🌸", "🌷", "💗", "✨", "🌼"];

    for (let i = 0; i < count; i++) {
      const petal = document.createElement("span");

      petal.textContent =
        flowers[Math.floor(Math.random() * flowers.length)];

      petal.style.cssText = `
        position:absolute;
        left:${Math.random() * 100}%;
        top:-35px;
        font-size:${16 + Math.random() * 20}px;
        animation:bhabhiPetalFall ${3 + Math.random() * 3}s linear forwards;
        animation-delay:${Math.random() * 0.8}s;
      `;

      layer.appendChild(petal);
    }

    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 7000);
  }

  // GIFT BOX OPENING
  function revealGift() {
    const gift = $("#giftBox") || $(".gift-box") || $(".gift");

    if (gift) {
      gift.classList.add("opened", "open", "is-open");
    }

    const teddy = $("#teddy") || $(".teddy");

    if (teddy) {
      teddy.classList.add("show", "visible", "revealed");
    }

    const note =
  $("#giftNote") ||
  $("#gift-note") ||
  $(".gift-note") ||
  $(".gift-message");

    if (note) {
  note.classList.remove("hidden");
  note.hidden = false;
  note.style.display = "block";
  note.classList.add("show", "visible", "revealed");
    }

    const message = $("#giftMessage");

    if (message) {
      message.hidden = false;
    }

    petals(42);
  }

  // BIRTHDAY WISH JAR
  const wishes = [
    "Aapki zindagi hamesha khushiyon se bhari rahe. 💗",
    "Aapki har muskurahat yun hi bani rahe. ✨",
    "Aapko dher saara pyaar, sukoon aur khushiyan milein. 🌷",
    "Aap hamare parivaar ki bahut pyaari khushi hain. 💐"
  ];

  let wishIndex = 0;

  function nextWish() {
    const target =
      $("#wishText") ||
      $(".wish-text") ||
      $("#wishMessage") ||
      $(".wish-message");

    if (target) {
      target.textContent = wishes[wishIndex % wishes.length];
      target.classList.remove("wish-pop");

      void target.offsetWidth;

      target.classList.add("wish-pop");
    }

    wishIndex++;
    petals(10);
  }

  // BIRTHDAY CANDLES
  function blowCandles() {
    const flames = $$(
      ".candle-flame, .flame, .flames, [data-flame]"
    );

    flames.forEach((flame) => {
      flame.classList.add("blown-out", "off");
      flame.style.opacity = "0";
      flame.style.transform = "scale(0)";
    });

    const message =
      $("#candleMessage") || $(".candle-message");

    if (message) {
      message.hidden = false;
      message.classList.add("show", "visible");
    }

    petals(18);
  }

  // FINAL SECRET MESSAGE
  function secret() {
    const message =
      $("#secretMessage") ||
      $(".secret-message") ||
      $("#finalMessage");

    if (message) {
      message.hidden = false;
      message.classList.add("show", "visible", "revealed");
    } else {
      alert(
        "Shipra Bhabhi, Aap hamare liye bahut special hain. Aapka har din khushiyon se bhara rahe! 💗"
      );
    }

    petals(24);
  }

  // MAKE FUNCTIONS AVAILABLE TO HTML
  window.petals = petals;
  window.revealGift = revealGift;
  window.nextWish = nextWish;
  window.blowCandles = blowCandles;
  window.secret = secret;

  // ANIMATION STYLES
  const style = document.createElement("style");

  style.textContent = `
    @keyframes bhabhiPetalFall {
      0% {
        transform: translateY(-20px) rotate(0deg);
        opacity: 0;
      }
      10% { opacity: 1; }
      100% {
        transform: translateY(110vh) rotate(540deg);
        opacity: 0;
      }
    }

    .wish-pop {
      animation: bhabhiWishPop .45s ease;
    }

    @keyframes bhabhiWishPop {
      0% {
        opacity: .25;
        transform: translateY(8px) scale(.98);
      }
      100% {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
  `;

  document.head.appendChild(style);

})();


// ==================================
// CONTINUOUS BIRTHDAY BACKGROUND MUSIC
// ==================================

(() => {
  const STORAGE_KEY = "shipraBirthdayMusic";

  let savedState = null;

  try {
    savedState = JSON.parse(
      sessionStorage.getItem(STORAGE_KEY)
    );
  } catch (error) {
    savedState = null;
  }

  const audio = document.createElement("audio");

  audio.src = "./birthday-song.mp3";
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = 0.5;

  let wantsMusic = savedState?.shouldPlay === true;

  function saveMusicState() {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          time: audio.currentTime || savedState?.time || 0,
          shouldPlay: wantsMusic
        })
      );
    } catch (error) {
      console.log("Music state could not be saved.");
    }
  }

  const button = document.createElement("button");

  button.id = "birthdayMusicButton";
  button.textContent = wantsMusic
    ? "♫ Tap to Continue"
    : "♫ Play Music";

  button.style.cssText = `
    position:fixed;
    bottom:20px;
    right:16px;
    z-index:99999;
    padding:13px 20px;
    border:1px solid #e8c6d8;
    border-radius:30px;
    background:#fff0f6;
    color:#8b476b;
    font-size:14px;
    font-weight:bold;
    box-shadow:0 4px 15px #0002;
    cursor:pointer;
  `;

  document.body.appendChild(button);

  // RESTORE PREVIOUS SONG POSITION
  audio.addEventListener("loadedmetadata", async () => {
    if (savedState && Number.isFinite(savedState.time)) {
      try {
        audio.currentTime = Math.min(
          savedState.time,
          audio.duration || savedState.time
        );
      } catch (error) {
        console.log("Could not restore song position.");
      }
    }

    // TRY TO CONTINUE MUSIC ON THE NEXT PAGE
    if (wantsMusic) {
      try {
        await audio.play();
        button.textContent = "♫ Pause Music";
      } catch (error) {
        button.textContent = "♫ Tap to Continue";
      }
    }
  });

  // PLAY / PAUSE BUTTON
  button.addEventListener("click", async () => {
    try {
      if (audio.paused) {
        await audio.play();
        wantsMusic = true;
        button.textContent = "♫ Pause Music";
      } else {
        audio.pause();
        wantsMusic = false;
        button.textContent = "♫ Play Music";
      }

      saveMusicState();

    } catch (error) {
      button.textContent = "♫ Tap to Continue";
      console.error("Music playback error:", error);
    }
  });

  // SAVE SONG POSITION WHILE PLAYING
  audio.addEventListener("timeupdate", () => {
    if (!audio.paused) {
      saveMusicState();
    }
  });

  // SAVE BEFORE LEAVING THE PAGE
  window.addEventListener("pagehide", () => {
    saveMusicState();
  });

  audio.addEventListener("ended", () => {
    button.textContent = "♫ Play Music";
    wantsMusic = false;
    saveMusicState();
  });

})();
