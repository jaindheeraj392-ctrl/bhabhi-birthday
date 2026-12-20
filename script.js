
/* SHIPRA BHABHI - BIRTHDAY MUSIC PLAYER */

(() => {
  const audio = document.createElement("audio");

  audio.src = "./birthday-song.mp3";
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = 0.5;

  const button = document.createElement("button");

  button.id = "birthdayMusicButton";
  button.textContent = "♫ Play Music";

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

  button.addEventListener("click", async () => {
    try {
      if (audio.paused) {
        await audio.play();
        button.textContent = "♫ Pause Music";
      } else {
        audio.pause();
        button.textContent = "♫ Play Music";
      }
    } catch (error) {
      console.error("Music playback error:", error);
      button.textContent = "Try Again ♫";
    }
  });

  audio.addEventListener("ended", () => {
    button.textContent = "♫ Play Music";
  });

})();
