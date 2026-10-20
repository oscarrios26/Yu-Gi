import "./style.scss";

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

const searchContainer = document.querySelector<HTMLElement>(".search-container");
const textBox = document.querySelector<HTMLInputElement>(".input-text");
const autoComplete = document.querySelector<HTMLElement>(".autocomplete");
const cardSect = document.querySelector<HTMLElement>(".cards-sect");
const select = document.querySelector<HTMLSelectElement>("select");
const modal = document.querySelector<HTMLElement>(".modal");
const overlay = document.querySelector<HTMLElement>(".overlay");
const deleteButton = document.querySelector<HTMLButtonElement>(".delete-btn");
const cancelButton = document.querySelector<HTMLButtonElement>(".cancel-btn");

const getLocalStorage = (): YuGiOhCard[] => {
  const data = localStorage.getItem("myCard");
  return data ? JSON.parse(data) : [];
};

function setToggleSelect(): void {
  if (!getLocalStorage().length) {
    select!.classList.add("hidden");
  } else {
    select!.classList.remove("hidden");
  }
}

setToggleSelect();

function getLocalStorageCards(): void {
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

function getCards(cards: YuGiOhCard[]): void {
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
      setLocalStorage(cards);
    } else {
      autoComplete.classList.remove("active");
      autoComplete.innerHTML = "";
    }
  });
}


function setLocalStorage(cards: YuGiOhCard[]): void {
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
        setToggleSelect();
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

function sortCards(sortedCard?: YuGiOhCard[]): void {
  const cards = document.querySelectorAll(".cards-sect img");
  cards.forEach((e) => e.remove());
  sortedCard?.forEach((e) => {
    const img = document.createElement("img");
    img.src = e.card_images[0]!.image_url;
    cardSect!.appendChild(img);
  });
  deleteCard();
}



const alphabeticalQuicksort = (arr: YuGiOhCard[], isAZ: boolean): YuGiOhCard[] => {
  if (arr.length <= 1) return arr;
  const pivot = arr[0];
  if (!pivot) return arr;

  const pivotName = pivot.name;

  const left: YuGiOhCard[] = [];
  const middle: YuGiOhCard[] = [];
  const right: YuGiOhCard[] = [];

  for (const card of arr) {
    const comparison = card.name.localeCompare(pivotName);

    if (comparison === 0) {
      middle.push(card);
    } else if (isAZ ? comparison < 0 : comparison > 0) {
      left.push(card);
    } else {
      right.push(card);
    }
  }

  return [
    ...alphabeticalQuicksort(left, isAZ),
    ...middle,
    ...alphabeticalQuicksort(right, isAZ)
  ];
};


const AZ = (arr: YuGiOhCard[]): YuGiOhCard[] => alphabeticalQuicksort(arr, true);

const ZA = (arr: YuGiOhCard[]): YuGiOhCard[] => alphabeticalQuicksort(arr, false);



const quicksortHelper = (arr: (YuGiOhCard | undefined)[], low: number, high: number, isAscending: boolean): void => {
  if (low < high) {
    const pivotIndex = partition(arr, low, high, isAscending);
    quicksortHelper(arr, low, pivotIndex - 1, isAscending);
    quicksortHelper(arr, pivotIndex + 1, high, isAscending);
  }
};

const partition = (arr: (YuGiOhCard | undefined)[], low: number, high: number, isAscending: boolean): number => {
  const pivot = arr[high];
  if (!pivot) return high;

  const pivotAtk = pivot.atk ?? 0;
  let i = low - 1;

  for (let j = low; j < high; j++) {
    const current = arr[j];

    const currentAtk = current!.atk ?? 0;
    const shouldSwap = isAscending
      ? currentAtk <= pivotAtk
      : currentAtk >= pivotAtk;

    if (shouldSwap) {
      i++;
      const temp = arr[i];
      arr[i] = current;
      arr[j] = temp;
    }
  }

  const finalTemp = arr[i + 1];
  arr[i + 1] = arr[high];
  arr[high] = finalTemp;

  return i + 1;
};


const ascending = (arr: YuGiOhCard[]): YuGiOhCard[] => {
  const copy = [...arr] as (YuGiOhCard | undefined)[];
  quicksortHelper(copy, 0, copy.length - 1, true);
  return copy as YuGiOhCard[];
};

const descending = (arr: YuGiOhCard[]): YuGiOhCard[] => {
  const copy = [...arr] as (YuGiOhCard | undefined)[];
  quicksortHelper(copy, 0, copy.length - 1, false);
  return copy as YuGiOhCard[];
};



select!.addEventListener("change", (e) => {
  const target = e.target as HTMLSelectElement;
  const parseCards = getLocalStorage();
  switch (target.value) {
    case "name-ascending":
      const sortedAZ = AZ(parseCards);
      sortCards(sortedAZ);
      break;
    case "name-descending":
      const sortedZA = ZA(parseCards);
      sortCards(sortedZA);
      break;
    case "spell-card":
      const spellCards = parseCards.filter((card) => {
        return card.type === "Spell Card";
      });
      const spellAZ = AZ(spellCards);
      sortCards(spellAZ);
      break;
    case "trap-card":
      const trapCards = parseCards.filter((card) => {
        return card.type === "Trap Card";
      });
      const trapAZ = AZ(trapCards);
      sortCards(trapAZ);
      break;
    case "atk-ascending":
      let monsterCardAsc = parseCards.filter((card) => {
        return card.type !== "Trap Card";
      });
      monsterCardAsc = monsterCardAsc.filter((card) => {
        return card.type !== "Spell Card";
      });
      const monsterAsc = ascending(monsterCardAsc);
      sortCards(monsterAsc);
      break;
    case "atk-descending":
      let monsterCardDesc = parseCards.filter((card) => {
        return card.type !== "Trap Card";
      });
      monsterCardDesc = monsterCardDesc.filter((card) => {
        return card.type !== "Spell Card";
      });
      const monsterDesc = descending(monsterCardDesc);
      sortCards(monsterDesc);
      break;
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
  try {
    const res = await axios.get<YuGiOhCard[]>("https://db.ygoprodeck.com/api/v7/cardinfo.php");
    getCards(res.data.data);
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
fetchCards();