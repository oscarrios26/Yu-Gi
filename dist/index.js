"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const playBtn = document.querySelector(".btn-play");
if (playBtn) {
    playBtn.addEventListener("click", () => {
        window.open("./game/index.html", "_self");
    });
}
const collectBtn = document.querySelector(".btn-collect");
if (collectBtn) {
    collectBtn.addEventListener("click", () => {
        window.open("./collection/index.html", "_self");
    });
}
//# sourceMappingURL=index.js.map