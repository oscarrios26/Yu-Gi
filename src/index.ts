import './style.scss';

function setupNavButton(selector: string, url: string): void {
  const btn = document.querySelector<HTMLButtonElement>(selector);
  btn?.addEventListener("click", () => window.open(url, "_self"));
}

setupNavButton(".btn-play", "./game/index.html");
setupNavButton(".btn-collect", "./collection/index.html");
