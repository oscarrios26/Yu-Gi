async function allCards() {
	try {
		const res = await axios.get(
			"https://db.ygoprodeck.com/api/v7/cardinfo.php"
		);
		search(res.data.data);
		console.log(res.data.data);
	} catch (error) {
		throw error;
	}
}
allCards();

const SEARCH_CONTAINER = document.querySelector(".search-container");
const TEXT = document.querySelector(".input-text");
const AUTOCOMPLETE = document.querySelector(".autocomplete");
const CARDS_DIV = document.querySelector(".cards-div");

function search(cards) {
	TEXT.addEventListener("keyup", (e) => {
		let userInput = e.target.value.toLowerCase();
		if (userInput) {
			let filteredArray = cards.filter((card) => {
				return card.name.toLowerCase().startsWith(userInput);
			});
			let autoCompleteNames = filteredArray.map((card) => {
				return `<li>${card.name}<li>`;
			});
			console.log(autoCompleteNames);
			searchSuggestions(autoCompleteNames, cards);
		} else if (userInput === "") {
			AUTOCOMPLETE.classList.remove("active");
			AUTOCOMPLETE.innerHTML = "";
		}
	});
}

function searchSuggestions(autoCompleteNames, cards) {
	let listNames = autoCompleteNames.join("");
	console.log(listNames);
	AUTOCOMPLETE.innerHTML = listNames;
	AUTOCOMPLETE.classList.add("active");
	let list = document.querySelectorAll(".autocomplete li");
	console.log(list);
	list.forEach((li) => {
		li.addEventListener("click", (e) => {
			let currentCard = cards.find((card) => {
				return card.name === e.target.innerText;
			});
			console.log(currentCard);
			let imgTag = document.createElement("img");
			imgTag.src = currentCard.card_images[0].image_url;
			CARDS_DIV.appendChild(imgTag);
			TEXT.value = "";
			AUTOCOMPLETE.classList.remove("active");
			AUTOCOMPLETE.innerHTML = "";
		});
	});
}
