async function fetchApi() {
	try {
		const resp = await axios.get(
			"https://db.ygoprodeck.com/api/v7/cardinfo.php"
		);
		console.log(resp);
	} catch (error) {
		throw error;
	}
}
fetchApi();

const PLAYER_CARD_1 = document.querySelector(".player_card1");
const PLAYER_CARD_2 = document.querySelector(".player_card2");
const PLAYER_CARD_3 = document.querySelector(".player_card3");
const PLAYER_CARD_4 = document.querySelector(".player_card4");
const PLAYER_CARD_5 = document.querySelector(".player_card5");

const COMPUTER_CARD_1 = document.querySelector(".computer_card1");
const COMPUTER_CARD_2 = document.querySelector(".computer_card2");
const COMPUTER_CARD_3 = document.querySelector(".computer_card3");
const COMPUTER_CARD_4 = document.querySelector(".computer_card4");
const COMPUTER_CARD_5 = document.querySelector(".computer_card5");
