const playBtn = document.querySelector(".btn-play");
playBtn.addEventListener("click", () => {
	window.open("./game/index.html", "_self");
});

const collectBtn = document.querySelector(".btn-collect");
collectBtn.addEventListener("click", () => {
	window.open("./collection/index.html", "_self");
});
