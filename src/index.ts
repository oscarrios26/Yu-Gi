const playBtn = document.querySelector<HTMLButtonElement>(".btn-play");
if (playBtn) {
  playBtn.addEventListener("click", (): void => {
    window.open("./game/index.html", "_self");
  });
}

const collectBtn = document.querySelector<HTMLButtonElement>(".btn-collect");
if (collectBtn) {
  collectBtn.addEventListener("click", (): void => {
    window.open("./collection/index.html", "_self");
  });
}
