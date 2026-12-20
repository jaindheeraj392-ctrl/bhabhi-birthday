
/* Shipra Bhabhi Birthday Website - Interactions */

(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  // Flower petals animation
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

  // Gift box opening
  function revealGift() {
    const gift =
      $("#giftBox") || $(".gift-box") || $(".gift");

    if (gift) {
      gift.classList.add("opened", "open", "is-open");
    }

    const teddy = $("#teddy") || $(".teddy");

    if (teddy) {
      teddy.classList.add("show", "visible", "revealed");
    }

    const note =
      $("#giftNote") ||
      $(".gift-note") ||
      $(".gift-message");

    if (note) {
      note.classList.add("show", "visible", "revealed");
    }

    const message = $("#giftMessage");

    if (message) {
      message.hidden = false;
    }

    petals(42);
  }

  // Birthday wishes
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
      target.textContent =
        wishes[wishIndex % wishes.length];

      target.classList.remove("wish-pop");

      void target.offsetWidth;

      target.classList.add("wish-pop");
    }

    wishIndex++;

    petals(10);
  }

  // Blow birthday candles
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

  // Final secret message
  function secret() {
    const message =
      $("#secretMessage") ||
      $(".secret-message") ||
      $("#finalMessage");

    if (message) {
      message.hidden = false;
      message.classList.add(
        "show",
        "visible",
        "revealed"
      );
    } else {
      alert(
        "Shipra Bhabhi, Aap hamare liye bahut special hain. Aapka har din khushiyon se bhara rahe! 💗"
      );
    }

    petals(24);
  }

  // Make functions accessible to HTML buttons
  window.petals = petals;
  window.revealGift = revealGift;
  window.nextWish = nextWish;
  window.blowCandles = blowCandles;
  window.secret = secret;

  // Animation styles
  const style = document.createElement("style");

  style.textContent = `
    @keyframes bhabhiPetalFall {
      0% {
        transform: translateY(-20px) rotate(0deg);
        opacity: 0;
      }

      10% {
        opacity: 1;
      }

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

/* Birthday Background Music */

(() => {
  const audio = new Audio("birthday-song.mp3");
  audio.loop = true;
  audio.volume = 0.45;

  const savedTime = sessionStorage.getItem("birthdayMusicTime");

  if (savedTime) {
    audio.currentTime = Number(savedTime);
  }

  const button = document.createElement("button");

  button.innerHTML = "♫ Play Music";
  button.id = "birthdayMusicButton";

  button.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 16px;
    z-index: 10000;
    padding: 12px 19px;
    border: 1px solid #e8c6d8;
    border-radius: 30px;
    background: #fff0f6;
    color: #8b476b;
    font-size: 14px;
    font-weight: bold;
    box-shadow: 0 4px 15px #0002;
    cursor: pointer;
  `;

  document.body.appendChild(button);

  let playing = false;

  button.addEventListener("click", async () => {
    if (!playing) {
      try {
        await audio.play();
        playing = true;
        button.innerHTML = "♫ Pause Music";
      } catch (error) {
        button.innerHTML = "Tap to Play ♫";
      }
    } else {
      audio.pause();
      playing = false;
      button.innerHTML = "♫ Play Music";
    }
  });

  audio.addEventListener("timeupdate", () => {
    sessionStorage.setItem(
      "birthdayMusicTime",
      audio.currentTime
    );
  });

})();

