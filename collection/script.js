const searchContainer = document.querySelector(".search-container");
const textBox = document.querySelector(".input-text");
const autoComplete = document.querySelector(".autocomplete");
const cardSect = document.querySelector(".cards-sect");
const select = document.querySelector("select");

const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const deleteButton = document.querySelector(".delete-btn");
const cancelButton = document.querySelector(".cancel-btn");

async function getCards() {
	try {
		const res = await axios.get(
			"https://db.ygoprodeck.com/api/v7/cardinfo.php"
		);
		searchCards(res.data.data);
	} catch (error) {
		throw error;
	}
}
getCards();

const getLocalStorage = () => JSON.parse(localStorage.getItem("myCard"));

function toggleSelect() {
	if (localStorage.getItem("myCard") === "[]") {
		select.classList.add("hidden");
	} else {
		select.classList.remove("hidden");
	}
}

toggleSelect();

if (localStorage.getItem("myCard")) {
	let parseCards = getLocalStorage();
	parseCards.forEach((card) => {
		let imgTag = document.createElement("img");
		imgTag.src = card.card_images[0].image_url;
		cardSect.appendChild(imgTag);
	});
}

document.addEventListener("click", (e) => {
	if (e.target.nodeName !== searchContainer) {
		autoComplete.classList.remove("active");
		autoComplete.innerHTML = "";
		textBox.value = "";
	}
});

function searchCards(cards) {
	textBox.addEventListener("keyup", (e) => {
		let userInput = e.target.value.toLowerCase();
		if (userInput) {
			let filteredNames = cards
				.filter((card) => card.name.toLowerCase().startsWith(userInput))
				.map((card) => `<li>${card.name}</li>`)
				.join("");
			autoComplete.innerHTML = filteredNames;
			autoComplete.classList.add("active");
			saveLocalStorage(cards);
		} else if (userInput === "") {
			autoComplete.classList.remove("active");
			autoComplete.innerHTML = "";
		}
	});
}

function saveLocalStorage(cards) {
	let cardArray = [];
	let list = document.querySelectorAll(".autocomplete li");
	list.forEach((li) => {
		li.addEventListener("click", (e) => {
			let currentCard = cards.find((card) => card.name === e.target.innerText);
			if (localStorage.getItem("myCard")) {
				let parseCards = getLocalStorage();
				parseCards.forEach((card) => {
					cardArray.push(card);
				});
			}
			cardArray.push(currentCard);
			localStorage.setItem("myCard", JSON.stringify(cardArray));
			let img = document.createElement("img");
			img.src = currentCard.card_images[0].image_url;
			cardSect.append(img);
			textBox.value = "";
			autoComplete.classList.remove("active");
			autoComplete.innerHTML = "";
			toggleSelect();
			deleteCard();
		});
	});
}

const closeModal = () => {
	modal.classList.add("hidden");
	overlay.classList.add("hidden");
};

function deleteCard() {
	let currentCards = document.querySelectorAll(".cards-sect > img");
	currentCards.forEach((card) => {
		card.addEventListener("click", () => {
			let localStorageArray = getLocalStorage();
			modal.classList.remove("hidden");
			overlay.classList.remove("hidden");
			deleteButton.addEventListener("click", () => {
				let index = localStorageArray.findIndex(
					(e) => e.card_images[0].image_url === card.currentSrc
				);
				localStorageArray.splice(index, 1);
				localStorage.setItem("myCard", JSON.stringify(localStorageArray));
				card.remove();
				toggleSelect();
				closeModal();
			});
			cancelButton.addEventListener("click", () => {
				closeModal();
			});
		});
	});
}
deleteCard();

const AZ = (arr) => arr.sort((a, b) => a.name.localeCompare(b.name));

const ZA = (arr) => arr.sort((a, b) => b.name.localeCompare(a.name));

const ascending = (arr) => arr.sort((a, b) => a.atk - b.atk);

const descending = (arr) => arr.sort((a, b) => b.atk - a.atk);

select.addEventListener("change", (e) => {
	let CARDS = document.querySelectorAll(".cards-sect img");
	let parseCards = getLocalStorage();
	switch (e.target.value) {
		case "name-ascending":
			let sortedAZ = AZ(parseCards);
			CARDS.forEach((e) => e.remove());
			sortedAZ.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				cardSect.appendChild(img);
			});
			deleteCard();
			break;
		case "name-descending":
			let sortedZA = ZA(parseCards);
			CARDS.forEach((e) => e.remove());
			sortedZA.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				cardSect.appendChild(img);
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
				cardSect.appendChild(img);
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
				cardSect.appendChild(img);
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
				cardSect.appendChild(img);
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
				cardSect.appendChild(img);
			});
			deleteCard();
			break;
		case "default":
			CARDS.forEach((e) => e.remove());
			parseCards.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				cardSect.appendChild(img);
			});
			deleteCard();
			break;
	}
});
