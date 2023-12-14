async function allCards() {
	try {
		const res = await axios.get(
			"https://db.ygoprodeck.com/api/v7/cardinfo.php"
		);
		search(res.data.data);
	} catch (error) {
		throw error;
	}
}
allCards();

const SEARCH_CONTAINER = document.querySelector(".search-container");
const TEXT = document.querySelector(".input-text");
const AUTOCOMPLETE = document.querySelector(".autocomplete");
const CARDS_DIV = document.querySelector(".cards-div");
const SORT = document.querySelector("select");

function search(cards) {
	TEXT.addEventListener("keyup", (e) => {
		let userInput = e.target.value.toLowerCase();
		if (userInput) {
			let filteredArray = cards.filter((card) => {
				return card.name.toLowerCase().startsWith(userInput);
			});
			let autoCompleteNames = filteredArray.map((card) => {
				return `<li>${card.name}</li>`;
			});
			searchSuggestions(autoCompleteNames, cards);
		} else if (userInput === "") {
			AUTOCOMPLETE.classList.remove("active");
			AUTOCOMPLETE.innerHTML = "";
		}
	});
}
let cardArray = [];

document.addEventListener("click", (e) => {
	if (e.target.nodeName !== SEARCH_CONTAINER) {
		AUTOCOMPLETE.classList.remove("active");
		AUTOCOMPLETE.innerHTML = "";
		TEXT.value = "";
	}
});

function searchSuggestions(autoCompleteNames, cards) {
	let listNames = autoCompleteNames.join("");
	AUTOCOMPLETE.innerHTML = listNames;
	AUTOCOMPLETE.classList.add("active");
	let list = document.querySelectorAll(".autocomplete li");
	list.forEach((li) => {
		li.addEventListener("click", (e) => {
			let currentCard = cards.find((card) => {
				return card.name === e.target.innerText;
			});
			if (localStorage.getItem("myCard")) {
				let parseCards = JSON.parse(localStorage.getItem("myCard"));
				cardArray = [];
				parseCards.forEach((card) => {
					cardArray.push(card);
				});
			}
			cardArray.push(currentCard);
			localStorage.setItem("myCard", JSON.stringify(cardArray));
			let parseCards = JSON.parse(localStorage.getItem("myCard"));
			let imgTag = document.createElement("img");
			imgTag.src = parseCards[parseCards.length - 1].card_images[0].image_url;
			CARDS_DIV.appendChild(imgTag);
			TEXT.value = "";
			AUTOCOMPLETE.classList.remove("active");
			AUTOCOMPLETE.innerHTML = "";
		});
	});
}

if (localStorage.getItem("myCard")) {
	let parseCards = JSON.parse(localStorage.getItem("myCard"));
	parseCards.forEach((card) => {
		let imgTag = document.createElement("img");
		imgTag.src = card.card_images[0].image_url;
		CARDS_DIV.appendChild(imgTag);
	});
}

const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const deleteButton = document.querySelector(".delete-btn");
const cancelButton = document.querySelector(".cancel-btn");

const openModal = function () {
	modal.classList.remove("hidden");
	overlay.classList.remove("hidden");
};

const closeModal = function () {
	modal.classList.add("hidden");
	overlay.classList.add("hidden");
};

function deleteCard() {
	let currentCards = document.querySelectorAll("img");
	currentCards.forEach((card) => {
		card.addEventListener("click", () => {
			openModal();
			deleteButton.addEventListener("click", () => {
				let localStorageArray = JSON.parse(localStorage.getItem("myCard"));
				let index = localStorageArray.findIndex(
					(i) => i.card_images[0].image_url === card.currentSrc
				);
				localStorageArray.splice(index, 1);
				localStorage.setItem("myCard", JSON.stringify(localStorageArray));
				card.remove();
				closeModal();
			});
			cancelButton.addEventListener("click", () => {
				closeModal();
			});
		});
	});
}
deleteCard();

const AZ = (arr) => {
	return arr.sort((a, b) => a.name.localeCompare(b.name));
};

const ZA = (arr) => {
	return arr.sort((a, b) => b.name.localeCompare(a.name));
};

const ascending = (arr) => {
	return arr.sort((a, b) => a.atk - b.atk);
};

const descending = (arr) => {
	return arr.sort((a, b) => b.atk - a.atk);
};

SORT.addEventListener("change", (e) => {
	let CARDS = document.querySelectorAll(".cards-div img");
	parseCards = JSON.parse(localStorage.getItem("myCard"));
	switch (e.target.value) {
		case "name-ascending":
			let sortedAZ = AZ(parseCards);
			CARDS.forEach((e) => e.remove());
			sortedAZ.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				CARDS_DIV.append(img);
			});
			deleteCard();
			break;
		case "name-descending":
			let sortedZA = ZA(parseCards);
			CARDS.forEach((e) => e.remove());
			sortedZA.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				CARDS_DIV.append(img);
			});
			deleteCard();
			break;
		case "spell-card":
			let spellCards = parseCards.filter((card) => {
				return card.type === "Spell Card";
			});
			let spellAZ = AZ(spellCards);
			CARDS.forEach((e) => e.remove());
			spellAZ.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				CARDS_DIV.append(img);
			});
			deleteCard();
			break;
		case "trap-card":
			let trapCards = parseCards.filter((card) => {
				return card.type === "Trap Card";
			});
			let trapAZ = AZ(trapCards);
			CARDS.forEach((e) => e.remove());
			trapAZ.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				CARDS_DIV.append(img);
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
			let monsterAsc = ascending(monsterCardAsc);
			CARDS.forEach((e) => e.remove());
			monsterAsc.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				CARDS_DIV.append(img);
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
			let monsterDesc = descending(monsterCardDesc);
			CARDS.forEach((e) => e.remove());
			monsterDesc.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				CARDS_DIV.append(img);
			});
			deleteCard();
			break;
		case "default":
			CARDS.forEach((e) => e.remove());
			parseCards.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				CARDS_DIV.append(img);
			});
			deleteCard();
			break;
	}
});

//i need to find a way to get rid of all the delete()
