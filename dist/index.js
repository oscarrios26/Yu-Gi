function setupNavButton(selector, url) {
    const btn = document.querySelector(selector);
    btn?.addEventListener("click", () => window.open(url, "_self"));
}
setupNavButton(".btn-play", "./game/index.html");
setupNavButton(".btn-collect", "./collection/index.html");
export {};
//# sourceMappingURL=index.js.map