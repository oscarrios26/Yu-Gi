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
	const RANDOM_INDEX1 = Math.floor(Math.random() * monsterCards.length + 1);
	const RANDOM_INDEX2 = Math.floor(Math.random() * monsterCards.length + 1);
	const RANDOM_INDEX3 = Math.floor(Math.random() * monsterCards.length + 1);
	const RANDOM_INDEX4 = Math.floor(Math.random() * monsterCards.length + 1);
	const RANDOM_INDEX5 = Math.floor(Math.random() * monsterCards.length + 1);

	const RANDOM_INDEX6 = Math.floor(Math.random() * monsterCards.length + 1);
	const RANDOM_INDEX7 = Math.floor(Math.random() * monsterCards.length + 1);
	const RANDOM_INDEX8 = Math.floor(Math.random() * monsterCards.length + 1);
	const RANDOM_INDEX9 = Math.floor(Math.random() * monsterCards.length + 1);
	const RANDOM_INDEX10 = Math.floor(Math.random() * monsterCards.length + 1);
}
