const home = document.querySelector<HTMLButtonElement>(".start-home-btn");
const startGame = document.querySelector<HTMLButtonElement>(".start-btn");
const startModal = document.querySelector<HTMLElement>(".start-modal");
const overlayStart = document.querySelector<HTMLElement>(".overlay-start");

const playerCard1 = document.querySelector<HTMLImageElement>(".player-card1");
const playerCard2 = document.querySelector<HTMLImageElement>(".player-card2");
const playerCard3 = document.querySelector<HTMLImageElement>(".player-card3");
const playerCard4 = document.querySelector<HTMLImageElement>(".player-card4");
const playerCard5 = document.querySelector<HTMLImageElement>(".player-card5");

const computerBattleDiv = document.querySelector<HTMLElement>(".computer-battle");
const playerChosenCard = document.querySelector<HTMLElement>(".player-battle");

const playerAtk = document.querySelector<HTMLElement>(".player-atk");
const playerDef = document.querySelector<HTMLElement>(".player-def");
const computerAtk = document.querySelector<HTMLElement>(".computer-atk");
const computerDef = document.querySelector<HTMLElement>(".computer-def");
const points = document.querySelector<HTMLElement>(".player-atk-div");

const modal = document.querySelector<HTMLElement>(".modal");
const modalTitle = document.querySelector<HTMLElement>(".modal-title");
const overlay = document.querySelector<HTMLElement>(".overlay");
const playBtn = document.querySelector<HTMLButtonElement>(".play-btn");
const homeBtn = document.querySelector<HTMLButtonElement>(".home-btn");

// const playerCards = [];
// const computerCards = [];

// const playerCardProfile = {
//   alias: null,
//   atk: null,
//   def: null,
//   getCard: function (card) {
//     this.alias = card.name;
//     this.atk = card.atk;
//     this.def = card.def;
//   },
// };
// const computerCardProfile = {
//   alias: null,
//   atk: null,
//   def: null,
//   getCard: function (card) {
//     this.alias = card.name;
//     this.atk = card.atk;
//     this.def = card.def;
//   },
// };

home!.addEventListener("click", () => {
  window.open("../index.html", "_self");
});

// const openModal = (text) => {
//   const playAgainBtn = document.querySelector(".play-btn");
//   const homeBtn = document.querySelector(".home-btn");
//   playAgainBtn.addEventListener("click", () => {
//     window.location.reload();
//   });

//   homeBtn.addEventListener("click", () => {
//     window.open("../index.html", "_self");
//   });

//   modalTitle.innerText = text;
//   modal.classList.remove("hidden");
//   overlay.classList.remove("hidden");
// };

// function randomizedCards(cards) {
//   const monsterCards = cards.filter(
//     (card) => card.type === "Normal Monster" && card.atk !== 0 && card.def !== 0
//   );
//   const randomIndex1 = Math.floor(Math.random() * monsterCards.length);
//   const randomIndex2 = Math.floor(Math.random() * monsterCards.length);
//   const randomIndex3 = Math.floor(Math.random() * monsterCards.length);
//   const randomIndex4 = Math.floor(Math.random() * monsterCards.length);
//   const randomIndex5 = Math.floor(Math.random() * monsterCards.length);

//   const randomIndex6 = Math.floor(Math.random() * monsterCards.length);
//   const randomIndex7 = Math.floor(Math.random() * monsterCards.length);
//   const randomIndex8 = Math.floor(Math.random() * monsterCards.length);
//   const randomIndex9 = Math.floor(Math.random() * monsterCards.length);
//   const randomIndex10 = Math.floor(Math.random() * monsterCards.length);
//   getPlayerCards(
//     monsterCards,
//     randomIndex1,
//     randomIndex2,
//     randomIndex3,
//     randomIndex4,
//     randomIndex5
//   );
//   getComputerCards(
//     monsterCards,
//     randomIndex6,
//     randomIndex7,
//     randomIndex8,
//     randomIndex9,
//     randomIndex10
//   );
// }

// function getPlayerCards(
//   monsterCards,
//   randomIndex1,
//   randomIndex2,
//   randomIndex3,
//   randomIndex4,
//   randomIndex5
// ) {
//   const playerIndexes = [
//     randomIndex1,
//     randomIndex2,
//     randomIndex3,
//     randomIndex4,
//     randomIndex5,
//   ];
//   if (new Set(playerIndexes).size !== 5) {
//     randomizedCards();
//   }
//   playerIndexes.forEach((i) => playerCards.push(monsterCards[i]));
//   playerCard1.src = playerCards[0].card_images[0].image_url;
//   playerCard2.src = playerCards[1].card_images[0].image_url;
//   playerCard3.src = playerCards[2].card_images[0].image_url;
//   playerCard4.src = playerCards[3].card_images[0].image_url;
//   playerCard5.src = playerCards[4].card_images[0].image_url;
// }

// function getComputerCards(
//   monsterCards,
//   randomIndex6,
//   randomIndex7,
//   randomIndex8,
//   randomIndex9,
//   randomIndex10
// ) {
//   const defaultCardsPlay = document.querySelectorAll(".player-card > img");
//   const computerIndexes = [
//     randomIndex6,
//     randomIndex7,
//     randomIndex8,
//     randomIndex9,
//     randomIndex10,
//   ];
//   defaultCardsPlay.forEach((card) => {
//     card.classList.add("disabled");
//   });
//   computerIndexes.forEach((i) => computerCards.push(monsterCards[i]));
//   setTimeout(() => {
//     const img = document.createElement("img");
//     img.src = computerCards[0].card_images[0].image_url;
//     computerBattleDiv.append(img);
//     const pickedCard = computerCards.find(
//       (e) => e.card_images[0].image_url === img.src
//     );
//     computerCardProfile.getCard(pickedCard);
//     computerAtk.innerText = computerCardProfile.atk;
//     computerDef.innerText = computerCardProfile.def;
//     const defaultCardsComp = document.querySelectorAll(".computer-card > img");
//     const randomIndex = Math.floor(Math.random() * defaultCardsComp.length);
//     defaultCardsComp[randomIndex].remove();
//     pickFirstCard();
//     defaultCardsPlay.forEach((card) => {
//       card.classList.remove("disabled");
//     });
//   }, 1000);
// }

// function pickFirstCard() {
//   const defaultCardsPlay = document.querySelectorAll(".player-card > img");
//   defaultCardsPlay.forEach((card) => {
//     card.addEventListener("click", (e) => {
//       const pickedCard = playerCards.find(
//         (e) => e.card_images[0].image_url === card.src
//       );
//       playerCardProfile.getCard(pickedCard);
//       playerAtk.innerText = playerCardProfile.atk;
//       playerDef.innerText = playerCardProfile.def;
//       points.classList.remove("computer-div-display");
//       const img = document.createElement("img");
//       img.src = e.target.src;
//       playerChosenCard.append(img);
//       card.remove();
//       defaultCardsPlay.forEach((card) => {
//         card.classList.add("disabled");
//       });
//       playGame();
//     });
//   });
// }

// function playGame() {
//   const computerCard = document.querySelector(".computer-battle > img");
//   const playerCard = document.querySelector(".player-battle > img");
//   const playerDeck = document.querySelectorAll(".player-card > img");
//   if (playerCardProfile.atk >= computerCardProfile.def) {
//     // I win in the first move
//     setTimeout(() => {
//       const stopInterval = setInterval(() => {
//         --computerCardProfile.def;
//         computerDef.innerText = computerCardProfile.def;
//         computerCard.classList.toggle("in-attack");
//         if (computerCardProfile.def === 0) {
//           computerCard.classList.add("fade-out");
//           computerCard.classList.remove("in-attack");
//           const indexCard = computerCards.findIndex(
//             (card) => card.name === computerCardProfile.alias
//           );
//           computerCards.splice(indexCard, 1);
//           computerCard.remove();
//           computerAtk.innerText = 0;
//           computerDef.innerText = 0;
//           clearInterval(stopInterval);
//           if (computerCards.length === 0) {
//             openModal("Congrats you won!!");
//           }
//           computerMove();
//         }
//       }, 0.1);
//     }, 1000);
//   }
//   if (playerCardProfile.atk < computerCardProfile.def) {
//     // If i dont defeat the monster in first move
//     const pointsLeft = computerCardProfile.def - playerCardProfile.atk;
//     setTimeout(() => {
//       const stopInterval = setInterval(() => {
//         --computerCardProfile.def;
//         computerDef.innerText = computerCardProfile.def;
//         computerCard.classList.toggle("in-attack");
//         if (computerCardProfile.def === pointsLeft) {
//           computerCard.classList.remove("in-attack");
//           clearInterval(stopInterval);
//           if (computerCardProfile.atk >= playerCardProfile.def) {
//             // If computer defeats me in second move
//             setTimeout(() => {
//               const stopInterval = setInterval(() => {
//                 --playerCardProfile.def;
//                 playerDef.innerText = playerCardProfile.def;
//                 playerCard.classList.toggle("in-attack");
//                 if (playerCardProfile.def === 0) {
//                   const indexCard = playerCards.findIndex(
//                     (card) => card.name === playerCardProfile.alias
//                   );
//                   playerCards.splice(indexCard, 1);
//                   playerCard.classList.add("fade-out");
//                   playerCard.classList.remove("in-attack");
//                   playerAtk.innerText = 0;
//                   playerDef.innerText = 0;
//                   playerCard.remove();
//                   playerDeck.forEach((card) => {
//                     card.classList.remove("disabled");
//                   });
//                   clearInterval(stopInterval);
//                   if (playerCards.length === 0) {
//                     openModal("Sorry you lost!");
//                   }
//                 }
//               }, 0.1);
//             }, 1000);
//           } else if (computerCardProfile.atk < playerCardProfile.def) {
//             // If computer doens't defeat me in second move
//             const pointsLeft = playerCardProfile.def - computerCardProfile.atk;
//             setTimeout(() => {
//               const stopInterval = setInterval(() => {
//                 --playerCardProfile.def;
//                 playerDef.innerText = playerCardProfile.def;
//                 playerCard.classList.toggle("in-attack");
//                 if (playerCardProfile.def === pointsLeft) {
//                   playerCard.classList.remove("in-attack");
//                   clearInterval(stopInterval);
//                   if (playerCardProfile.atk < computerCardProfile.def) {
//                     // If i dont defeat the computer
//                     const pointsLeft =
//                       computerCardProfile.def - playerCardProfile.atk;
//                     setTimeout(() => {
//                       const stopInterval = setInterval(() => {
//                         --computerCardProfile.def;
//                         computerDef.innerText = computerCardProfile.def;
//                         computerCard.classList.toggle("in-attack");
//                         if (computerCardProfile.def === pointsLeft) {
//                           computerCard.classList.remove("in-attack");
//                           clearInterval(stopInterval);
//                           if (
//                             computerCardProfile.atk >= playerCardProfile.def
//                           ) {
//                             // If computer defeats me
//                             setTimeout(() => {
//                               const stopInterval = setInterval(() => {
//                                 --playerCardProfile.def;
//                                 playerDef.innerText = playerCardProfile.def;
//                                 playerCard.classList.toggle("in-attack");
//                                 if (playerCardProfile.def === 0) {
//                                   const indexCard = playerCards.findIndex(
//                                     (card) =>
//                                       card.name === playerCardProfile.alias
//                                   );
//                                   playerCards.splice(indexCard, 1);
//                                   playerCard.classList.add("fade-out");
//                                   playerCard.classList.remove("in-attack");
//                                   playerAtk.innerText = 0;
//                                   playerDef.innerText = 0;
//                                   playerCard.remove();
//                                   playerDeck.forEach((card) => {
//                                     card.classList.remove("disabled");
//                                   });
//                                   clearInterval(stopInterval);
//                                   if (playerCards.length === 0) {
//                                     openModal("Sorry you lost!");
//                                   }
//                                 }
//                               }, 0.1);
//                             }, 1000);
//                           } else if (
//                             computerCardProfile.atk < playerCardProfile.def
//                           ) {
//                             // If computer doens't defeat me
//                             const pointsLeft =
//                               playerCardProfile.def - computerCardProfile.atk;
//                             setTimeout(() => {
//                               const stopInterval = setInterval(() => {
//                                 --playerCardProfile.def;
//                                 playerDef.innerText = playerCardProfile.def;
//                                 playerCard.classList.toggle("in-attack");
//                                 if (playerCardProfile.def === pointsLeft) {
//                                   playerCard.classList.remove("in-attack");
//                                   clearInterval(stopInterval);
//                                   if (
//                                     playerCardProfile.atk >=
//                                     computerCardProfile.def
//                                   ) {
//                                     // If i defeat computer
//                                     setTimeout(() => {
//                                       const stopInterval = setInterval(() => {
//                                         --computerCardProfile.def;
//                                         computerDef.innerText =
//                                           computerCardProfile.def;
//                                         computerCard.classList.toggle(
//                                           "in-attack"
//                                         );
//                                         if (computerCardProfile.def === 0) {
//                                           const indexCard =
//                                             computerCards.findIndex(
//                                               (card) =>
//                                                 card.name ===
//                                                 computerCardProfile.alias
//                                             );
//                                           computerCards.splice(indexCard, 1);
//                                           computerCard.classList.add(
//                                             "fade-out"
//                                           );
//                                           computerCard.classList.remove(
//                                             "in-attack"
//                                           );
//                                           computerCard.remove();
//                                           computerAtk.innerText = 0;
//                                           computerDef.innerText = 0;
//                                           clearInterval(stopInterval);
//                                           if (computerCards.length === 0) {
//                                             openModal("Congrats you won!!");
//                                           }
//                                           computerMove();
//                                         }
//                                       }, 0.1);
//                                     }, 1000);
//                                   }
//                                 }
//                               }, 0.1);
//                             }, 1000);
//                           }
//                         }
//                       }, 0.1);
//                     }, 1000);
//                   }
//                   if (playerCardProfile.atk >= computerCardProfile.def) {
//                     // If i defeat computer
//                     setTimeout(() => {
//                       const stopInterval = setInterval(() => {
//                         --computerCardProfile.def;
//                         computerDef.innerText = computerCardProfile.def;
//                         computerCard.classList.toggle("in-attack");
//                         if (computerCardProfile.def === 0) {
//                           const indexCard = computerCards.findIndex(
//                             (card) => card.name === computerCardProfile.alias
//                           );
//                           computerCards.splice(indexCard, 1);
//                           computerCard.classList.add("fade-out");
//                           computerCard.classList.remove("in-attack");
//                           computerCard.remove();
//                           computerAtk.innerText = 0;
//                           computerDef.innerText = 0;
//                           clearInterval(stopInterval);
//                           if (computerCards.length === 0) {
//                             openModal("Congrats you won!!");
//                           }
//                           computerMove();
//                         }
//                       }, 0.1);
//                     }, 1000);
//                   }
//                 }
//               }, 0.1);
//             }, 1000);
//           }
//         }
//       }, 0.1);
//     }, 1000);
//   }
// }

// // this code is for when i defeat the computer and its the computers turn

// function computerMove() {
//   const playerCard = document.querySelector(".player-battle > img");
//   const playerDeck = document.querySelectorAll(".player-card > img");
//   if (computerCards.length) {
//     const randomCardIndex = Math.floor(Math.random() * computerCards.length);
//     const img = document.createElement("img");
//     if (computerCards.length && playerCards.length)
//       img.src = computerCards[randomCardIndex].card_images[0].image_url;
//     computerBattleDiv.append(img);
//     const pickedCard = computerCards.find(
//       (e) => e.card_images[0].image_url === img.src
//     );
//     computerCardProfile.getCard(pickedCard);
//     computerAtk.innerText = computerCardProfile.atk;
//     computerDef.innerText = computerCardProfile.def;
//     const defaultCards = document.querySelectorAll(".computer-card > img");
//     const randomIndex = Math.floor(Math.random() * defaultCards.length);
//     defaultCards[randomIndex].remove();

//     if (computerCardProfile.atk >= playerCardProfile.def) {
//       //if computer defeats me
//       setTimeout(() => {
//         const stopInterval = setInterval(() => {
//           --playerCardProfile.def;
//           playerDef.innerText = playerCardProfile.def;
//           playerCard.classList.toggle("in-attack");
//           if (playerCardProfile.def === 0) {
//             playerCard.classList.add("fade-out");
//             playerCard.classList.remove("in-attack");
//             playerCard.remove();
//             const indexCard = playerCards.findIndex(
//               (card) => card.name === playerCardProfile.alias
//             );
//             playerCards.splice(indexCard, 1);
//             playerAtk.innerText = 0;
//             playerDef.innerText = 0;
//             playerDeck.forEach((card) => {
//               card.classList.remove("disabled");
//             });
//             points.classList.add("computer-div-display");
//             clearInterval(stopInterval);
//             if (playerCards.length === 0) {
//               openModal("Sorry you lost!");
//             }
//           }
//         }, 0.1);
//       }, 2000);
//     } else if (computerCardProfile.atk < playerCardProfile.def) {
//       //if computer doesnt defeat me
//       const pointsLeft = playerCardProfile.def - computerCardProfile.atk;
//       setTimeout(() => {
//         const stopInterval = setInterval(() => {
//           --playerCardProfile.def;
//           playerDef.innerText = playerCardProfile.def;
//           playerCard.classList.toggle("in-attack");
//           if (playerCardProfile.def === pointsLeft) {
//             playerCard.classList.remove("in-attack");
//             playerDeck.forEach((card) => {
//               card.classList.remove("disabled");
//             });
//             clearInterval(stopInterval);
//             playGame();
//           }
//         }, 0.1);
//       }, 2000);
//     }
//   }
// }

startGame!.addEventListener("click", async ():Promise<void> => {
  startModal!.classList.add("hidden-modal");
  overlayStart!.classList.add("hidden");
  await fetchApi();
});

async function fetchApi() {
  try {
    const resp = await axios.get(
      "https://db.ygoprodeck.com/api/v7/cardinfo.php"
    );
    randomizedCards(resp.data.data);
  } catch (error) {
    const parentElement = document.querySelector("main");
    const childrenToSelect = parentElement.querySelectorAll(':not(.error-div)')
    childrenToSelect.forEach(node => node.innerText = '')
    childrenToSelect.innerText = ''
    document.querySelector(".error-div > h1").innerText = '500 - Server Error'
    document.querySelector(".error-div > p").innerText = 'Sorry please try again later.'
  }
}