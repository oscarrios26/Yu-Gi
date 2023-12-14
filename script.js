const PLAY_BTN = document.querySelector(".btn-play");
PLAY_BTN.addEventListener("click", () => {
	window.open("./game/index.html", "_self");
});

const COLLECT_BTN = document.querySelector(".btn-collect");
COLLECT_BTN.addEventListener("click", () => {
	window.open("./collection/index.html", "_self");
});
