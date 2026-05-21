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
  atk?: number;
  def?: number;
  race: string;
  card_images: CardImage[];
}

declare const axios: {
  get: <T>(url: string) => Promise<{ data: { data: T } }>;
};

const searchContainer = document.querySelector<HTMLDivElement>(".search-container");
const textBox = document.querySelector<HTMLInputElement>(".input-text");
const autoComplete = document.querySelector<HTMLDivElement>(".autocomplete");
const cardSect = document.querySelector<HTMLDivElement>(".cards-sect");
const select = document.querySelector<HTMLSelectElement>("select");
const modal = document.querySelector<HTMLDivElement>(".modal");
const overlay = document.querySelector<HTMLDivElement>(".overlay");
const deleteButton = document.querySelector<HTMLButtonElement>(".delete-btn");
const cancelButton = document.querySelector<HTMLButtonElement>(".cancel-btn");

const getLocalStorage = (): YuGiOhCard[] => {
  const data = localStorage.getItem("myCard");
  return data ? JSON.parse(data) : [];
};

function toggleSelect(): void {
  if (!select) return;
  if (localStorage.getItem("myCard") === "[]") {
    select.classList.add("hidden");
  } else {
    select.classList.remove("hidden");
  }
}

toggleSelect();

function getLocalStorageCards(): void {
  if (localStorage.getItem("myCard")) {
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
  console.log(target)
  console.log(searchContainer)
  if (searchContainer && !searchContainer.contains(target)) {
    autoComplete?.classList.remove("active");
    if (autoComplete) autoComplete.innerHTML = "";
    if (textBox) textBox.value = "";
  }
});

function searchCards(cards: YuGiOhCard[]): void {
  textBox?.addEventListener("keyup", (e: Event) => {
    const target = e.target as HTMLInputElement;
    const userInput = target.value.toLowerCase();

    if (!autoComplete) return;

    if (userInput) {
      const filteredNames = cards
        .filter((card) => card.name.toLowerCase().startsWith(userInput))
        .map((card) => `<li>${card.name}</li>`)
        .join("");

      autoComplete.innerHTML = filteredNames;
      autoComplete.classList.add("active");
      saveLocalStorage(cards);
    } else {
      autoComplete.classList.remove("active");
      autoComplete.innerHTML = "";
    }
  });
}


function saveLocalStorage(cards: YuGiOhCard[]): void {
  const cardArray: YuGiOhCard[] = [];
  const list = document.querySelectorAll<HTMLLIElement>(".autocomplete li");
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
        toggleSelect();
        deleteCard();
      }
    });
  });
}

const closeModal = (): void => {
  modal?.classList.add("hidden");
  overlay?.classList.add("hidden");
};

function deleteCard(): void {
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
        toggleSelect();
        closeModal();
      });
      cancelButton?.addEventListener("click", () => {
        closeModal();
      });
    });
  });
}
deleteCard();

const AZ = (arr: YuGiOhCard[]): YuGiOhCard[] => arr.sort((a, b) => a.name.localeCompare(b.name));

const ZA = (arr: YuGiOhCard[]): YuGiOhCard[] => arr.sort((a, b) => b.name.localeCompare(a.name));

const ascending = (arr: YuGiOhCard[]): YuGiOhCard[] =>
  [...arr].sort((a, b) => (a.atk ?? 0) - (b.atk ?? 0));

const descending = (arr: YuGiOhCard[]): YuGiOhCard[] =>
  [...arr].sort((a, b) => (b.atk ?? 0) - (a.atk ?? 0));


select!.addEventListener("change", (e) => {
  const target = e.target as HTMLSelectElement;
  const cards = document.querySelectorAll(".cards-sect img");
  const parseCards = getLocalStorage();
  switch (target.value) {
    case "name-ascending":
      const sortedAZ = AZ(parseCards);
      cards.forEach((e) => e.remove());
      sortedAZ.forEach((e) => {
        const img = document.createElement("img");
        img.src = e.card_images[0]!.image_url;
        cardSect!.appendChild(img);
      });
      deleteCard();
      break;
    case "name-descending":
      const sortedZA = ZA(parseCards);
      cards.forEach((e) => e.remove());
      sortedZA.forEach((e) => {
        const img = document.createElement("img");
        img.src = e.card_images[0]!.image_url;
        cardSect!.appendChild(img);
      });
      deleteCard();
      break;
    case "spell-card":
      const spellCards = parseCards.filter((card) => {
        return card.type === "Spell Card";
      });
      const spellAZ = AZ(spellCards);
      cards.forEach((e) => e.remove());
      spellAZ.forEach((e) => {
        const img = document.createElement("img");
        img.src = e.card_images[0]!.image_url;
        cardSect!.appendChild(img);
      });
      deleteCard();
      break;
    case "trap-card":
      const trapCards = parseCards.filter((card) => {
        return card.type === "Trap Card";
      });
      const trapAZ = AZ(trapCards);
      cards.forEach((e) => e.remove());
      trapAZ.forEach((e) => {
        const img = document.createElement("img");
        img.src = e.card_images[0]!.image_url;
        cardSect!.appendChild(img);
      });
      deleteCard();
      break;
    case "atk-ascending":
      let monsterCardAsc = parseCards.filter((card) => {
        return card.type !== "Trap Card";
      });
      monsterCardAsc = monsterCardAsc.filter((card) => {
        return card.type !== "Spell Card";
      });
      const monsterAsc = ascending(monsterCardAsc);
      cards.forEach((e) => e.remove());
      monsterAsc.forEach((e) => {
        const img = document.createElement("img");
        img.src = e.card_images[0]!.image_url;
        cardSect!.appendChild(img);
      });
      deleteCard();
      break;
    case "atk-descending":
      let monsterCardDesc = parseCards.filter((card) => {
        return card.type !== "Trap Card";
      });
      monsterCardDesc = monsterCardDesc.filter((card) => {
        return card.type !== "Spell Card";
      });
      const monsterDesc = descending(monsterCardDesc);
      cards.forEach((e) => e.remove());
      monsterDesc.forEach((e) => {
        const img = document.createElement("img");
        img.src = e.card_images[0]!.image_url;
        cardSect!.appendChild(img);
      });
      deleteCard();
      break;
    case "default":
      cards.forEach((e) => e.remove());
      parseCards.forEach((e) => {
        const img = document.createElement("img");
        img.src = e.card_images[0]!.image_url;
        cardSect!.appendChild(img);
      });
      deleteCard();
      break;
  }
});


async function getCards(): Promise<void> {
  try {
    const res = await axios.get<YuGiOhCard[]>("https://db.ygoprodeck.com/api/v7/cardinfo.php");
    searchCards(res.data.data);
  } catch (error) {
    const parentElement = document.querySelector<HTMLElement>('.container');
    const errorHeading = document.querySelector<HTMLHeadingElement>(".error-div > h1");
    const errorText = document.querySelector<HTMLParagraphElement>(".error-div > p");

    if (parentElement) {
      const childrenToSelect = parentElement.querySelectorAll<HTMLElement>(':not(.error-div)');
      childrenToSelect.forEach(node => node.innerText = '');
    }

    if (errorHeading) errorHeading.innerText = '500 - Server Error';
    if (errorText) errorText.innerText = 'Sorry please try again later.';
  }
}
getCards();