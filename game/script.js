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

let computerBattleDiv = document.querySelector(".computer-battle");
let playerChosenCard = document.querySelector(".player-battle");

let playerAtk = document.querySelector(".player-atk");
let playerDef = document.querySelector(".player-def");
let computerAtk = document.querySelector(".computer-atk");
let computerDef = document.querySelector(".computer-def");
let points = document.querySelector(".player-atk-div")

let playerCards = [];
let computerCards = [];

let playerCardProfile = {
  alias: null,
  atk: null,
  def: null,
  getCard: function (card) {
    this.alias = card.name
    this.atk = card.atk
    this.def = card.def
  }
}
let computerCardProfile = {
  alias: null,
  atk: null,
  def: null,
  getCard: function (card) {
    this.alias = card.name
    this.atk = card.atk
    this.def = card.def
  }
}

console.log(computerCardProfile)

function randomizedCards(cards) {
  const monsterCards = cards.filter((card) => card.type === "Normal Monster" && card.atk !== 0 && card.def !==0);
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
  console.log(playerCards)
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
  console.log(computerCards)
	let img = document.createElement("img");
	img.src = computerCards[0].card_images[0].image_url;
  computerBattleDiv.append(img);
  let pickedCard = computerCards.find((e)=> e.card_images[0].image_url === img.src)
  computerCardProfile.getCard(pickedCard)
  computerAtk.innerText = computerCardProfile.atk
  computerDef.innerText = computerCardProfile.def
	let defaultCards = document.querySelectorAll(".computer-card > img");
	let randomIndex = Math.floor(Math.random() * defaultCards.length);
	defaultCards[randomIndex].remove();
}

function selectPlayerCard() {
	let defaultCards = document.querySelectorAll(".player-card > img");
	defaultCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      let pickedCard = playerCards.find((e)=> e.card_images[0].image_url === card.src)
      playerCardProfile.getCard(pickedCard)
      console.log(playerCardProfile)
      playerAtk.innerText = playerCardProfile.atk
      playerDef.innerText = playerCardProfile.def
      points.classList.remove("computer-div-display")
			let img = document.createElement("img");
			img.src = e.target.src;
      playerChosenCard.append(img);
      card.remove()
			defaultCards.forEach((card) => {
        card.classList.add("disabled");
      });
      playGame()
		});
  });
}

selectPlayerCard();

function playGame() {
  let computerCard = document.querySelector(".computer-battle > img");  
  let playerCard = document.querySelector(".player-battle > img");  
  if (playerCardProfile.atk >= computerCardProfile.def) {                     // I win in the first move
    setTimeout(() => {
    let stopInterval = setInterval(() => {
			--computerCardProfile.def
      computerDef.innerText = computerCardProfile.def
      computerCard.classList.toggle("in-attack")
      if (computerCardProfile.def === 0) {
        computerCard.classList.add("fade-out")
        computerCard.classList.remove("in-attack")
        let indexCard = computerCards.findIndex((card) => card.name === computerCardProfile.alias)
        computerCards.splice(indexCard, 1)
        computerCard.remove()
        clearInterval(stopInterval);
        nextComputerCard()
					}
				}, 0.1);
    },1000)
    
  }
  if (playerCardProfile.atk < computerCardProfile.def) {                      // If i dont kill the monster in first move
    let pointsLeft = computerCardProfile.def - playerCardProfile.atk
    setTimeout(() => {
      let stopInterval = setInterval(() => {
			--computerCardProfile.def
      computerDef.innerText = computerCardProfile.def
      computerCard.classList.toggle("in-attack")
      if (computerCardProfile.def === pointsLeft) {
        computerCardProfile.def = pointsLeft
        computerCard.classList.remove("in-attack")
        clearInterval(stopInterval);
        if (computerCardProfile.atk >= playerCardProfile.def) {        // If computer kills me in second move
          setTimeout(() => {
            let stopInterval = setInterval(() => {
            --playerCardProfile.def
            playerDef.innerText = playerCardProfile.def
            playerCard.classList.toggle("in-attack")
            if (playerCardProfile.def === 0) {
              playerCard.classList.add("fade-out")
              playerCard.classList.remove("in-attack")
              playerCard.remove()
              clearInterval(stopInterval);
            }
          },0.1)
          },1000)
        }
        else if (computerCardProfile.atk < playerCardProfile.def) {       // If computer doens't kill me in second move
          let pointsLeft = playerCardProfile.def - computerCardProfile.atk
          setTimeout(() => {
          let stopInterval = setInterval(() => {
            --playerCardProfile.def
            playerDef.innerText = playerCardProfile.def
            playerCard.classList.toggle("in-attack")
            if (playerCardProfile.def === pointsLeft) {
              playerCard.classList.remove("in-attack")
              clearInterval(stopInterval);
              if (playerCardProfile.atk >= computerCardProfile.def) {     // If i kill computer
                setTimeout(() => {
                  let stopInterval = setInterval(() => {
                  --computerCardProfile.def
                  computerDef.innerText = computerCardProfile.def
                  computerCard.classList.toggle("in-attack")
                  if (computerCardProfile.def === 0) {
                    computerCard.classList.add("fade-out")
                    computerCard.classList.remove("in-attack")
                    clearInterval(stopInterval);
                  }
                }, 0.1)
                },1000)
              }
            } 
          },0.1)
          }, 1000)
        }
      }
				}, 0.1); 
    },1000)
  }
}

function nextComputerCard() {
 
  
}