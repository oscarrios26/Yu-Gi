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

const PLAYER_CARD1 = document.querySelector(".player_card1");
const PLAYER_CARD2 = document.querySelector(".player_card2");
const PLAYER_CARD3 = document.querySelector(".player_card3");
const PLAYER_CARD4 = document.querySelector(".player_card4");
const PLAYER_CARD5 = document.querySelector(".player_card5");

const COMPUTER_CARD1 = document.querySelector(".computer_card1");
const COMPUTER_CARD2 = document.querySelector(".computer_card2");
const COMPUTER_CARD3 = document.querySelector(".computer_card3");
const COMPUTER_CARD4 = document.querySelector(".computer_card4");
const COMPUTER_CARD5 = document.querySelector(".computer_card5");

function randomizedCards(cards) {
	const monsterCards = cards.filter((card) => card.type === "Normal Monster");
	console.log(monsterCards);
	console.log(monsterCards.length);
	let randomIndex1 = Math.floor(Math.random() * monsterCards.length + 1);
	let randomIndex2 = Math.floor(Math.random() * monsterCards.length + 1);
	let randomIndex3 = Math.floor(Math.random() * monsterCards.length + 1);
	let randomIndex4 = Math.floor(Math.random() * monsterCards.length + 1);
	let randomIndex5 = Math.floor(Math.random() * monsterCards.length + 1);

	let RANDOM_INDEX6 = Math.floor(Math.random() * monsterCards.length + 1);
	let RANDOM_INDEX7 = Math.floor(Math.random() * monsterCards.length + 1);
	let RANDOM_INDEX8 = Math.floor(Math.random() * monsterCards.length + 1);
	let RANDOM_INDEX9 = Math.floor(Math.random() * monsterCards.length + 1);
	let RANDOM_INDEX10 = Math.floor(Math.random() * monsterCards.length + 1);

	playerMonsterCards(
		monsterCards,
		randomIndex1,
		randomIndex2,
		randomIndex3,
		randomIndex4,
		randomIndex5
	);
}

function playerMonsterCards(
	monsterCards,
	randomIndex1,
	randomIndex2,
	randomIndex3,
	randomIndex4,
	randomIndex5
) {
	let indexes = [
		randomIndex1,
		randomIndex2,
		randomIndex3,
		randomIndex4,
		randomIndex5,
	];
	if (new Set(indexes).size !== 5) {
		randomizedCards();
	}
	PLAYER_CARD1.src = monsterCards[randomIndex1].card_images[0].image_url;
	PLAYER_CARD2.src = monsterCards[randomIndex2].card_images[0].image_url;
	PLAYER_CARD3.src = monsterCards[randomIndex3].card_images[0].image_url;
	PLAYER_CARD4.src = monsterCards[randomIndex4].card_images[0].image_url;
	PLAYER_CARD5.src = monsterCards[randomIndex5].card_images[0].image_url;
}
