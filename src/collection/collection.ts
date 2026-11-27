interface CardImage {
  id: number;
  image_url: string;
  image_url_small: string;
  image_url_cropped: string;
}

interface YuGiOhCard {
  id: number;
  name: string;
  type: string;
  desc: string;
  atk?: number | null;
  def?: number | null;
  race: string;
  card_images: CardImage[];
}

const searchContainer = document.querySelector<HTMLElement>(".search-container");
const textBox = document.querySelector<HTMLInputElement>(".input-text");
const autoComplete = document.querySelector<HTMLElement>(".autocomplete");
const cardSect = document.querySelector<HTMLElement>(".cards-sect");
const select = document.querySelector<HTMLSelectElement>("select");
const modal = document.querySelector<HTMLElement>(".modal");
const overlay = document.querySelector<HTMLElement>(".overlay");
const deleteButton = document.querySelector<HTMLButtonElement>(".delete-btn");
const cancelButton = document.querySelector<HTMLButtonElement>(".cancel-btn");

let allCards: YuGiOhCard[] = [];
let isLoading = true;

const getLocalStorage = (): YuGiOhCard[] => {
  const data = localStorage.getItem("myCard");
  return data ? JSON.parse(data) : [];
};

function setToggleSelect() {
  if (!select) return;
  const hasCards = getLocalStorage().length > 0;
  select.classList.toggle("hidden", !hasCards);
}

setToggleSelect();

function getLocalStorageCards() {
  if (getLocalStorage().length) {
    const parseCards = getLocalStorage();
    parseCards.forEach((card) => {
      if (card.card_images?.[0]) {
        const imgTag = document.createElement("img");
        imgTag.src = card.card_images[0].image_url;
        cardSect?.appendChild(imgTag);
      }
    });
  }
}
getLocalStorageCards();

window.document.addEventListener("click", (e: Event) => {
  const target = e.target as HTMLElement;
  if (searchContainer && !searchContainer.contains(target)) {
    autoComplete?.classList.remove("active");
    if (autoComplete) autoComplete.innerHTML = "";
    if (textBox) textBox.value = "";
  }
});

function renderAutocomplete() {
  if (!textBox || !autoComplete) return;
  const userInput = textBox.value.trim().toLowerCase();

  if (!userInput) {
    autoComplete.classList.remove("active");
    autoComplete.innerHTML = "";
    return;
  }

  if (isLoading) {
    autoComplete.innerHTML = `<li class="loading-item">Loading...</li>`;
    autoComplete.classList.add("active");
    return;
  }

  const filteredNames = allCards
    .filter((card) => card.name.toLowerCase().startsWith(userInput))
    .map((card) => `<li>${card.name}</li>`)
    .join("");

  autoComplete.innerHTML = filteredNames;
  autoComplete.classList.add("active");
  setLocalStorage(allCards);
}


textBox?.addEventListener("keyup", renderAutocomplete);

function setLocalStorage(cards: YuGiOhCard[]) {
  const cardArray: YuGiOhCard[] = [];
  const list = document.querySelectorAll<HTMLLIElement>(".autocomplete li:not(.loading-item)");
  list.forEach((li) => {
    li.addEventListener("click", (e: Event) => {
      const target = e.target as HTMLLIElement;
      const currentCard = cards.find((card) => card.name === target.innerText);

      const parseCards = getLocalStorage();
      parseCards.forEach((card: YuGiOhCard) => {
        cardArray.push(card);
      });
      if (currentCard) {
        cardArray.push(currentCard);

        localStorage.setItem("myCard", JSON.stringify(cardArray));
        if (currentCard && currentCard.card_images?.[0]) {
          const img = document.createElement("img");
          img.src = currentCard.card_images[0].image_url;
          cardSect?.append(img);
        }

        if (textBox) textBox.value = "";
        if (autoComplete) {
          autoComplete.classList.remove("active");
          autoComplete.innerHTML = "";
        }
        setToggleSelect();
        deleteCard();
      }
    });
  });
}

const closeModal = () => {
  modal?.classList.add("hidden");
  overlay?.classList.add("hidden");
};

function deleteCard() {
  const currentCards = document.querySelectorAll<HTMLImageElement>(".cards-sect > img");
  currentCards.forEach((card) => {
    card.addEventListener("click", () => {
      const localStorageArray = getLocalStorage();
      modal?.classList.remove("hidden");
      overlay?.classList.remove("hidden");
      deleteButton?.addEventListener("click", () => {
        const index = localStorageArray.findIndex(
          (e) => e.card_images[0]?.image_url === card.currentSrc
        );
        localStorageArray.splice(index, 1);
        localStorage.setItem("myCard", JSON.stringify(localStorageArray));
        card.remove();
        setToggleSelect();
        closeModal();
      });
      cancelButton?.addEventListener("click", () => {
        closeModal();
      });
    });
  });
}
deleteCard();

function sortCards(sortedCard?: YuGiOhCard[]) {
  const cards = document.querySelectorAll(".cards-sect img");
  cards.forEach((e) => e.remove());
  sortedCard?.forEach((e) => {
    const img = document.createElement("img");
    img.src = e.card_images[0]!.image_url;
    cardSect!.appendChild(img);
  });
  deleteCard();
}

const AZ = (arr: YuGiOhCard[]): YuGiOhCard[] => arr.sort((a, b) => a.name.localeCompare(b.name));
const ZA = (arr: YuGiOhCard[]): YuGiOhCard[] => arr.sort((a, b) => b.name.localeCompare(a.name));
const ascending = (arr: YuGiOhCard[]): YuGiOhCard[] =>
  [...arr].sort((a, b) => (a.atk ?? 0) - (b.atk ?? 0));
const descending = (arr: YuGiOhCard[]): YuGiOhCard[] =>
  [...arr].sort((a, b) => (b.atk ?? 0) - (a.atk ?? 0));

select!.addEventListener("change", (e) => {
  const target = e.target as HTMLSelectElement;
  const parseCards = getLocalStorage();
  switch (target.value) {
    case "name-ascending":
      sortCards(AZ(parseCards));
      break;
    case "name-descending":
      sortCards(ZA(parseCards));
      break;
    case "spell-card":
      sortCards(AZ(parseCards.filter((card) => card.type === "Spell Card")));
      break;
    case "trap-card":
      sortCards(AZ(parseCards.filter((card) => card.type === "Trap Card")));
      break;
    case "atk-ascending": {
      const monsterCardAsc = parseCards.filter(
        (card) => card.type !== "Trap Card" && card.type !== "Spell Card"
      );
      sortCards(ascending(monsterCardAsc));
      break;
    }
    case "atk-descending": {
      const monsterCardDesc = parseCards.filter(
        (card) => card.type !== "Trap Card" && card.type !== "Spell Card"
      );
      sortCards(descending(monsterCardDesc));
      break;
    }
    case "default":
      sortCards(parseCards);
      deleteCard();
      break;
  }
});

declare const axios: {
  get: <T>(url: string) => Promise<{ data: { data: T } }>;
};

async function fetchCards(): Promise<void> {
  isLoading = true;
  try {
    const res = await axios.get<YuGiOhCard[]>("https://db.ygoprodeck.com/api/v7/cardinfo.php");
    allCards = res.data.data;
    isLoading = false;

    if (textBox?.value.trim()) {
      renderAutocomplete();
    }
  } catch (error) {
    isLoading = false;
    const parentElement = document.querySelector<HTMLElement>(".container");
    const errorHeading = document.querySelector<HTMLHeadingElement>(".error-div > h1");
    const errorText = document.querySelector<HTMLParagraphElement>(".error-div > p");

    if (parentElement) {
      const childrenToSelect = parentElement.querySelectorAll<HTMLElement>(":not(.error-div)");
      childrenToSelect.forEach((node) => (node.innerText = ""));
    }

    if (errorHeading) errorHeading.innerText = "500 - Server Error";
    if (errorText) errorText.innerText = "Sorry please try again later.";
  }
}
fetchCards();
