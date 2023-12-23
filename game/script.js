async function fetchApi() {
	try {
		const resp = await axios.get(
			"https://db.ygoprodeck.com/api/v7/cardinfo.php"
		);
		randomizedCards(resp.data.data);
	} catch (error) {
		throw error;
	}
}
fetchApi();

const playerCard1 = document.querySelector(".player-card1");
const playerCard2 = document.querySelector(".player-card2");
const playerCard3 = document.querySelector(".player-card3");
const playerCard4 = document.querySelector(".player-card4");
const playerCard5 = document.querySelector(".player-card5");

let comuterBattleDiv = document.querySelector(".computer-battle");
let playerChosenCard = document.querySelector(".player-battle");

let playerCards = [];
let computerCards = [];
console.log(playerCards)
console.log(computerCards)

let playerProfile = {
  alias: null,
  atk: null,
  def: null,
  getCard: function (card) {
    this.alias = card.name
    this.atk = card.atk
    this.def = card.def
  }
}
let computerProfile = {
  alias: null,
  atk: null,
  def: null,
  getCard: function (card) {
    this.alias = card.name
    this.atk = card.atk
    this.def = card.def
  }
}

function randomizedCards(cards) {
	const monsterCards = cards.filter((card) => card.type === "Normal Monster");
	let randomIndex1 = Math.floor(Math.random() * monsterCards.length);
	let randomIndex2 = Math.floor(Math.random() * monsterCards.length);
	let randomIndex3 = Math.floor(Math.random() * monsterCards.length);
	let randomIndex4 = Math.floor(Math.random() * monsterCards.length);
	let randomIndex5 = Math.floor(Math.random() * monsterCards.length);

	let randomIndex6 = Math.floor(Math.random() * monsterCards.length);
	let randomIndex7 = Math.floor(Math.random() * monsterCards.length);
	let randomIndex8 = Math.floor(Math.random() * monsterCards.length);
	let randomIndex9 = Math.floor(Math.random() * monsterCards.length);
	let randomIndex10 = Math.floor(Math.random() * monsterCards.length);

	getPlayerCards(monsterCards,randomIndex1,randomIndex2,randomIndex3,randomIndex4,randomIndex5);

	getComputerCards(monsterCards,randomIndex6,randomIndex7,randomIndex8,randomIndex9,randomIndex10);
}

function getPlayerCards(monsterCards, randomIndex1, randomIndex2, randomIndex3, randomIndex4, randomIndex5) {
	let playerIndexes = [
		randomIndex1,
		randomIndex2,
		randomIndex3,
		randomIndex4,
		randomIndex5,
	];
	if (new Set(playerIndexes).size !== 5) {
		randomizedCards();
	}
	playerIndexes.forEach((i) => playerCards.push(monsterCards[i]));

	playerCard1.src = playerCards[0].card_images[0].image_url;
	playerCard2.src = playerCards[1].card_images[0].image_url;
	playerCard3.src = playerCards[2].card_images[0].image_url;
	playerCard4.src = playerCards[3].card_images[0].image_url;
	playerCard5.src = playerCards[4].card_images[0].image_url;
}

function getComputerCards(monsterCards,randomIndex6,randomIndex7,randomIndex8,randomIndex9,randomIndex10) {
	let computerIndexes = [
		randomIndex6,
		randomIndex7,
		randomIndex8,
		randomIndex9,
		randomIndex10,
	];
	computerIndexes.forEach((i) => computerCards.push(monsterCards[i]));

	let img = document.createElement("img");
	img.src = computerCards[0].card_images[0].image_url;
  comuterBattleDiv.append(img);
  let pickedCard = computerCards.find((e)=> e.card_images[0].image_url === img.src)
  computerProfile.getCard(pickedCard)
  console.log(computerProfile)
	let defaultCards = document.querySelectorAll(".computer-card > img");
	let randomIndex = Math.floor(Math.random() * defaultCards.length);
	defaultCards[randomIndex].remove();
}

function selectedPlayerCard() {
	let defaultCards = document.querySelectorAll(".player-card > img");
	defaultCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      let pickedCard = playerCards.find((e)=> e.card_images[0].image_url === card.src)
      playerProfile.getCard(pickedCard)
      console.log(playerProfile)
			card.remove();
			let img = document.createElement("img");
			img.src = e.target.src;
			playerChosenCard.append(img);
			defaultCards.forEach((card) => {
				card.classList.add("disabled");
			});
		});
  });
}

selectedPlayerCard();
