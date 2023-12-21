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

const PLAYER_CARD1 = document.querySelector(".player-card1");
const PLAYER_CARD2 = document.querySelector(".player-card2");
const PLAYER_CARD3 = document.querySelector(".player-card3");
const PLAYER_CARD4 = document.querySelector(".player-card4");
const PLAYER_CARD5 = document.querySelector(".player-card5");

const COMPUTER_CARD1 = document.querySelector(".computer-card1");
const COMPUTER_CARD2 = document.querySelector(".computer-card2");
const COMPUTER_CARD3 = document.querySelector(".computer-card3");
const COMPUTER_CARD4 = document.querySelector(".computer-card4");
const COMPUTER_CARD5 = document.querySelector(".computer-card5");

let comuterBattleDiv = document.querySelector(".computer-battle");
let playerChosenCard = document.querySelector(".player-battle-card");

let playerCards = [];
let computerCards = [];

function randomizedCards(cards) {
	const monsterCards = cards.filter((card) => card.type === "Normal Monster");
	console.log(monsterCards);
	console.log(monsterCards.length);
	let randomIndex1 = Math.floor(Math.random() * monsterCards.length + 1);
	let randomIndex2 = Math.floor(Math.random() * monsterCards.length + 1);
	let randomIndex3 = Math.floor(Math.random() * monsterCards.length + 1);
	let randomIndex4 = Math.floor(Math.random() * monsterCards.length + 1);
	let randomIndex5 = Math.floor(Math.random() * monsterCards.length + 1);

	let randomIndex6 = Math.floor(Math.random() * monsterCards.length + 1);
	let randomIndex7 = Math.floor(Math.random() * monsterCards.length + 1);
	let randomIndex8 = Math.floor(Math.random() * monsterCards.length + 1);
	let randomIndex9 = Math.floor(Math.random() * monsterCards.length + 1);
	let randomIndex10 = Math.floor(Math.random() * monsterCards.length + 1);

	getPlayerCards(
		monsterCards,
		randomIndex1,
		randomIndex2,
		randomIndex3,
		randomIndex4,
		randomIndex5
	);

	getComputerCards(
		monsterCards,
		randomIndex6,
		randomIndex7,
		randomIndex8,
		randomIndex9,
		randomIndex10
	);
}

function getPlayerCards(
	monsterCards,
	randomIndex1,
	randomIndex2,
	randomIndex3,
	randomIndex4,
	randomIndex5
) {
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

	PLAYER_CARD1.src = monsterCards[randomIndex1].card_images[0].image_url;
	PLAYER_CARD2.src = monsterCards[randomIndex2].card_images[0].image_url;
	PLAYER_CARD3.src = monsterCards[randomIndex3].card_images[0].image_url;
	PLAYER_CARD4.src = monsterCards[randomIndex4].card_images[0].image_url;
	PLAYER_CARD5.src = monsterCards[randomIndex5].card_images[0].image_url;
}

function getComputerCards(
	monsterCards,
	randomIndex6,
	randomIndex7,
	randomIndex8,
	randomIndex9,
	randomIndex10
) {
	let computerIndexes = [
		randomIndex6,
		randomIndex7,
		randomIndex8,
		randomIndex9,
		randomIndex10,
	];
	computerIndexes.forEach((i) => computerCards.push(monsterCards[i]));

	let randomCompCard = Math.floor(Math.random() * computerCards.length + 1);
	let img = document.createElement("img");
	img.src = monsterCards[randomCompCard].card_images[0].image_url;
	comuterBattleDiv.append(img);
	let defaultCards = document.querySelectorAll(".computer-card > img");
	console.log(defaultCards);
	let randomIndex = Math.floor(Math.random() * defaultCards.length);
	defaultCards[randomIndex].remove();
}

console.log(playerCards);
console.log(computerCards);
