import "./style.scss";

interface CardImage {
  id: number;
  image_url: string;
  image_url_small: string;
  image_url_cropped: string;
}

interface YuGiOhCard {
  id: number;
  name: string;
  type: string;
  desc: string;
  atk: number;
  def: number;
  race: string;
  card_images: CardImage[];
}

interface CardProfile {
  alias: string;
  atk: number
  def: number
  getCard: (card: YuGiOhCard) => void;
}

const home = document.querySelector<HTMLButtonElement>(".start-home-btn");
const parentElement = document.querySelector<HTMLElement>("main");
const nextBtn = document.querySelector<HTMLButtonElement>(".next-btn");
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





const playerCards: YuGiOhCard[] = [];
const computerCards: YuGiOhCard[] = [];

const playerCardProfile: CardProfile = {
  alias: "",
  atk: 0,
  def: 0,
  getCard: function (card: YuGiOhCard) {
    this.alias = card.name;
    this.atk = card.atk;
    this.def = card.def;
  },
};
const computerCardProfile: CardProfile = {
  alias: "",
  atk: 0,
  def: 0,
  getCard: function (card: YuGiOhCard) {
    this.alias = card.name;
    this.atk = card.atk;
    this.def = card.def;
  },
};

home?.addEventListener("click", () => {
  window.open("../index.html", "_self");
});



function results(didWin: boolean) {
  if (didWin) {
    const victoryQuotes: string[] = [
      "The heart of the cards never fails! Justice prevails, and the duel is ours!",
      "Victory belongs to those who believe in their monsters until the very end!",
      "You fought well, but your defeat was written in the stars the moment we began!",
      "The dust settles, and only the strongest remains standing. You never stood a chance!",
      "Calculated to perfection. Total field domination achieved. Game over!",
      "And that's game! What can I say? The cards just love me!",
      "Whew, what a rush! Better luck next time—if you dare to challenge me again!"
    ];

    const randomVictory = victoryQuotes[Math.floor(Math.random() * victoryQuotes.length)];
    playTypewriter(randomVictory ?? 'victory is mine!');
  } else {
    const defeatQuotes: string[] = [
      "No... it can't be! My lifepoints... completely wiped out!",
      "The darkness has consumed my vanguard... my monsters have failed me!",
      "You bested me this time, but the bond with my deck will only grow stronger!",
      "You played brilliantly. Enjoy your victory for now, because I'm already editing my deck!",
      "GG. Your deck metrics completely overwhelmed my defensive capabilities.",
      "Total field depletion achieved. An exceptional display of tactical card mastery.",
      "Are you kidding me?! The top-deck luck on that last turn was completely illegal!",
      "Brutal... absolutely brutal. Rematch? Because my deck definitely misbehaved just now!"
    ];

    const randomDefeat = defeatQuotes[Math.floor(Math.random() * defeatQuotes.length)];

    playTypewriter(randomDefeat ?? "The duel is lost...");
  }

  nextBtn!.innerText = "Play Again";
  nextBtn!.addEventListener("click", () => {
    window.location.reload();
  });


}


let typewriterIntervalId: number | null = null;

function playTypewriter(sentence: string) {
  if (!parentElement) return;
  nextBtn!.classList.remove("ready-to-click");

  if (typewriterIntervalId !== null) {
    clearInterval(typewriterIntervalId);
    typewriterIntervalId = null;
  }

  let myHeading = parentElement.querySelector(".text-box") as HTMLHeadingElement;

  if (!myHeading) {
    myHeading = document.createElement("h2");
    myHeading.classList.add("text-box");
    parentElement.append(myHeading);
  }


  myHeading.textContent = "";

  let currentCharacterIndex = 0;
  const typingSpeed = 50;

  if (nextBtn) {
    nextBtn.disabled = true;
    nextBtn.style.cursor = "not-allowed";
  }

  typewriterIntervalId = window.setInterval(() => {
    if (currentCharacterIndex < sentence.length) {
      myHeading.textContent += sentence[currentCharacterIndex];
      currentCharacterIndex++;
    } else {
      if (typewriterIntervalId !== null) {
        clearInterval(typewriterIntervalId);
        typewriterIntervalId = null;
      }

      if (sentence === `Now it's your turn! choose a card!`) {
        nextBtn!.disabled = true;
        nextBtn!.style.cursor = "not-allowed";
        return
      }

      if (nextBtn) {
        nextBtn.disabled = false;
        nextBtn.style.cursor = "pointer";
        nextBtn.classList.add("ready-to-click");
      }
    }
  }, typingSpeed);
}



function randomizedCards(monsterCards: YuGiOhCard[]) {
  const randomIndex1 = Math.floor(Math.random() * monsterCards.length);
  const randomIndex2 = Math.floor(Math.random() * monsterCards.length);
  const randomIndex3 = Math.floor(Math.random() * monsterCards.length);
  const randomIndex4 = Math.floor(Math.random() * monsterCards.length);
  const randomIndex5 = Math.floor(Math.random() * monsterCards.length);

  const randomIndex6 = Math.floor(Math.random() * monsterCards.length);
  const randomIndex7 = Math.floor(Math.random() * monsterCards.length);
  const randomIndex8 = Math.floor(Math.random() * monsterCards.length);
  const randomIndex9 = Math.floor(Math.random() * monsterCards.length);
  const randomIndex10 = Math.floor(Math.random() * monsterCards.length);

  const playerIndexes = [
    randomIndex1,
    randomIndex2,
    randomIndex3,
    randomIndex4,
    randomIndex5,
  ];
  const computerIndexes = [
    randomIndex6,
    randomIndex7,
    randomIndex8,
    randomIndex9,
    randomIndex10,
  ];

  if (parentElement) {
    nextBtn!.style.display = "block";
    nextBtn!.disabled = true;
    nextBtn!.style.cursor = "not-allowed";
  }

  const greeting: string[] = ['Welcome to the ultimate arena! Draw your cards, summon your monsters, and let the duel begin!',
    'The shadows deepen! Draw your five cards and let the ultimate shadow duel begin!',
    'The ultimate duel awaits! Draw your cards and prepare for battle!',
    'The battle begins! Draw your cards and unleash your power!'
  ]
  const randomGreeting = greeting[Math.floor(Math.random() * greeting.length)];

  playTypewriter(randomGreeting ?? 'Welcome to the ultimate arena! Let the duel begin!');


  const handAnnouncement = ["My hand is complete! Five monsters stand ready to defend my honor. Let the battle phase begin!",
    "Hand finalized. Five tactical monsters are set on my field. Initiating battle phase now.",
    "My setup is optimal! Five cards are locked and ready for action. Let's see your counter-move.",
    "The deck has spoken! My front line is fully operational. Combat phase is officially live!",
    "My hand is perfect! Honestly, these five cards are all I need to wrap this up. Your move!"
  ];
  const randomHandAnnouncement = handAnnouncement[Math.floor(Math.random() * handAnnouncement.length)];
  nextBtn?.addEventListener("click", () => {
    playTypewriter(randomHandAnnouncement ?? 'My hand is complete! Five monsters stand ready to defend my honor. Let the battle phase begin!');

    getPlayerCards(monsterCards, playerIndexes, computerIndexes)
  }, { once: true });
}

function getPlayerCards(monsterCards: YuGiOhCard[], playerIndexes: number[], computerIndexes: number[]) {

  if (new Set(playerIndexes).size !== 5) {
    randomizedCards(monsterCards);
  }
  playerIndexes.forEach((i) => {
    if (monsterCards[i]) {
      playerCards.push(monsterCards[i]);
    }
  });
  const playerCardsElements = [
    playerCard1,
    playerCard2,
    playerCard3,
    playerCard4,
    playerCard5
  ];
  playerCardsElements.forEach((card, index) => {
    const imageUrl = playerCards[index]?.card_images[0]?.image_url;
    if (card && imageUrl) {
      card.src = imageUrl;
    }
  });
  nextBtn?.addEventListener("click", () => {
    getComputerCards(monsterCards, computerIndexes);
  }, { once: true });
}

function getComputerCards(monsterCards: YuGiOhCard[], computerIndexes: number[]) {
  const defaultCardsPlay = document.querySelectorAll<HTMLImageElement>(".player-card > img");
  defaultCardsPlay.forEach((card) => {
    card.classList.add("disabled");
  });
  computerIndexes.forEach((i) => {
    if (monsterCards[i]) {
      computerCards.push(monsterCards[i]);
    }
  });

  const img = document.createElement("img");
  const imageUrl = computerCards[0]?.card_images[0]?.image_url;
  if (imageUrl) {
    img.src = imageUrl;
  }
  computerBattleDiv?.append(img);

  const pickedCard = computerCards.find(
    (e) => e.card_images[0]?.image_url === img.src
  );

  playTypewriter(`My opponent draws ${pickedCard?.name}!`);

  if (pickedCard) {
    computerCardProfile.getCard(pickedCard);
    if (computerAtk) {
      computerAtk.innerText = computerCardProfile.atk?.toString() ?? "0";
    }
    if (computerDef) {
      computerDef.innerText = computerCardProfile.def?.toString() ?? "0";
    }
  }
  const defaultCardsComp = document.querySelectorAll<HTMLImageElement>(".computer-card > img");
  const randomIndex = Math.floor(Math.random() * defaultCardsComp.length);
  defaultCardsComp?.[randomIndex]?.remove();

  nextBtn?.addEventListener("click", () => {
    nextBtn!.disabled = false;

    playTypewriter(`Now it's my turn! I choose!`);

    pickFirstCard();
  }, { once: true });
  defaultCardsPlay.forEach((card) => {
    card.classList.remove("disabled");
  });
}

function pickFirstCard() {
  const defaultCardsPlay = document.querySelectorAll<HTMLImageElement>(".player-card > img");
  defaultCardsPlay.forEach((card) => {
    card.classList.add("hover");
    card.addEventListener("click", (e: Event) => {
      const target = e.target as HTMLImageElement;

      nextBtn!.disabled = false;
      nextBtn!.style.cursor = "pointer";

      const pickedCard = playerCards.find(
        (e) => e.card_images[0]?.image_url === card.src
      );

      if (pickedCard) {
        playerCardProfile.getCard(pickedCard);
        if (playerAtk) {
          playerAtk.innerText = playerCardProfile.atk?.toString() ?? "0";
        }
        if (playerDef) {
          playerDef.innerText = playerCardProfile.def?.toString() ?? "0";
        }

      }
      if (points) {
        points.classList.remove("computer-div-display");
      }
      const img = document.createElement("img");
      img.src = target.src;
      if (playerChosenCard) {
        playerChosenCard.append(img);
      }
      card.remove();

      card.classList.add("disabled");
      const heartOfCardsLines: string[] = [
        "I place my faith in the heart of the cards! I draw!",
        "The deck never guides me wrong! Guide my hand to victory—I draw!",
        "Destiny answers to me! Open the gates of fate—I draw!",
        "The heart of the cards beats within my soul! Let's go, I draw!",
        "My bonds with my monsters are absolute! Fate rests on this single card... I draw!",
        "The future isn't written yet! I trust my deck to light the way—I draw!",
      ];
      const randomHeartOfCardsLine = heartOfCardsLines[Math.floor(Math.random() * heartOfCardsLines.length)];

      nextBtn?.addEventListener("click", () => {
        playTypewriter(`${randomHeartOfCardsLine} ${playerCardProfile.alias}`);
        nextBtn?.addEventListener("click", () => {
          playTypewriter(`${playerCardProfile.alias} attack!!`);
          playGame();
        }, { once: true });
      }, { once: true });


      defaultCardsPlay.forEach((card) => {
        card.classList.add("disabled");
      });
    });

  });


}

function playGame() {
  const computerCard = document.querySelector<HTMLImageElement>(".computer-battle > img");
  const playerCard = document.querySelector<HTMLImageElement>(".player-battle > img");
  const playerDeck = document.querySelectorAll<HTMLImageElement>(".player-card > img");
  if (playerCardProfile.atk && computerCardProfile.def) {
    if (playerCardProfile.atk >= computerCardProfile.def) {
      // I win in the first move
      setTimeout(() => {
        const stopInterval = setInterval(() => {
          if (computerCardProfile.def !== undefined) {
            --computerCardProfile.def;
          }
          if (computerDef) {
            computerDef.innerText = computerCardProfile.def?.toString() ?? "0";
          }
          computerCard?.classList.toggle("in-attack");
          if (computerCardProfile.def === 0) {
            computerCard?.classList.add("fade-out");
            computerCard?.classList.remove("in-attack");
            const indexCard = computerCards.findIndex(
              (card) => card.name === computerCardProfile.alias
            );
            computerCards.splice(indexCard, 1);
            computerCard?.remove();
            if (computerAtk) {
              computerAtk.innerText = '0';
            }
            if (computerDef) {
              computerDef.innerText = '0';
            }
            clearInterval(stopInterval);
            const monsterName = playerCardProfile.alias ?? "Your monster";
            const destructionLines: string[] = [
              `Yes! ${monsterName} has been shattered to pieces! Send it straight to the Graveyard!`,
              `The battlefield consumes another soul... ${monsterName} falls into the dark abyss of the Graveyard!`,
              `Combat confirmed. ${monsterName} has been completely destroyed and sent to the Graveyard.`,
              `You fought bravely! Rest well in the Graveyard, mighty ${monsterName}.`
            ];
            const randomDestructionLine = destructionLines[Math.floor(Math.random() * destructionLines.length)];
            playTypewriter(randomDestructionLine ?? `Your monster was destroyed! Send it to the Graveyard!`);
            nextBtn?.addEventListener("click", () => {
              if (computerCards.length === 0) {
                results(true);
              }
              computerMove();
            }, { once: true });
          }
        }, 0.1);
      }, 1000);
    }
    if (playerCardProfile.atk < computerCardProfile.def) {
      // If i dont defeat the monster in first move
      const pointsLeft = computerCardProfile.def - playerCardProfile.atk;
      setTimeout(() => {
        const stopInterval = setInterval(() => {
          if (computerCardProfile.def !== undefined) {
            --computerCardProfile.def;
          }
          if (computerDef) {
            computerDef.innerText = computerCardProfile.def?.toString() ?? "0";
          }
          computerCard?.classList.toggle("in-attack");
          if (computerCardProfile.def === pointsLeft) {
            computerCard?.classList.remove("in-attack");
            clearInterval(stopInterval);

            playTypewriter(`oh no so close! i left you at ${computerCardProfile.def} health!`);



            nextBtn?.addEventListener("click", () => {

              if (computerCardProfile.atk! >= playerCardProfile.def!) {
                // If computer defeats me in second move
                setTimeout(() => {
                  const stopInterval = setInterval(() => {
                    if (playerCardProfile.def !== undefined) {
                      --playerCardProfile.def;
                    }
                    if (playerDef) {
                      playerDef.innerText = playerCardProfile.def?.toString() ?? "0";
                    }
                    playerCard?.classList.toggle("in-attack");
                    if (playerCardProfile.def === 0) {

                      const indexCard = playerCards.findIndex(
                        (card) => card.name === playerCardProfile.alias
                      );
                      playerCards.splice(indexCard, 1);
                      playerCard?.classList.add("fade-out");
                      playerCard?.classList.remove("in-attack");
                      if (playerAtk) {
                        playerAtk.innerText = "0";
                      }
                      if (playerDef) {
                        playerDef.innerText = "0";
                      }
                      playerCard?.remove();
                      playerDeck.forEach((card) => {
                        card.classList.remove("disabled");
                      });
                      clearInterval(stopInterval);

                      playTypewriter(`oh no! you defeated my ${playerCardProfile.alias}!`);


                      if (playerCards.length === 0) {
                        results(false);
                      }
                    }
                  }, 0.1);
                }, 1000);
              }
              else if (computerCardProfile.atk! < playerCardProfile.def!) {
                // If computer doens't defeat me in second move
                const pointsLeft = playerCardProfile.def! - computerCardProfile.atk!;
                setTimeout(() => {
                  const stopInterval = setInterval(() => {
                    if (playerCardProfile.def !== undefined) {
                      --playerCardProfile.def;
                    }
                    if (playerDef) {
                      playerDef.innerText = playerCardProfile.def?.toString() ?? "0";
                    }
                    playerCard?.classList.toggle("in-attack");
                    if (playerCardProfile.def === pointsLeft) {
                      playerCard?.classList.remove("in-attack");
                      clearInterval(stopInterval);
                      playTypewriter(`nice try but my ${playerCardProfile.alias} survived!`);
                      ////////////////
                      nextBtn.addEventListener("click", () => {
                        if (playerCardProfile.atk! < computerCardProfile.def!) {
                          // If i dont defeat the computer
                          const pointsLeft = computerCardProfile.def! - playerCardProfile.atk!;
                          setTimeout(() => {
                            const stopInterval = setInterval(() => {
                              if (computerCardProfile.def !== undefined) {
                                --computerCardProfile.def;
                              }
                              if (computerDef) {
                                computerDef.innerText = computerCardProfile.def?.toString() ?? "0";
                              }
                              computerCard?.classList.toggle("in-attack");
                              if (computerCardProfile.def === pointsLeft) {
                                computerCard?.classList.remove("in-attack");
                                clearInterval(stopInterval);
                                playTypewriter(`I was so close but your ${computerCardProfile.alias} survived! with ${computerCardProfile.def} points left`);

                                if (
                                  computerCardProfile.atk! >= playerCardProfile.def!
                                ) {
                                  // If computer defeats me
                                  setTimeout(() => {
                                    const stopInterval = setInterval(() => {
                                      if (playerCardProfile.def !== undefined) {
                                        --playerCardProfile.def;
                                      }
                                      if (playerDef) {
                                        playerDef.innerText = playerCardProfile.def?.toString() ?? "0";
                                      }
                                      playerCard?.classList.toggle("in-attack");
                                      if (playerCardProfile.def === 0) {
                                        const indexCard = playerCards.findIndex(
                                          (card) =>
                                            card.name === playerCardProfile.alias
                                        );
                                        playerCards.splice(indexCard, 1);
                                        playerCard?.classList.add("fade-out");
                                        playerCard?.classList.remove("in-attack");
                                        if (playerAtk) {
                                          playerAtk.innerText = "0";
                                        }
                                        if (playerDef) {
                                          playerDef.innerText = "0";
                                        }
                                        playerCard?.remove();
                                        playerDeck.forEach((card) => {
                                          card.classList.remove("disabled");
                                        });
                                        clearInterval(stopInterval);
                                        playTypewriter(`No!! your ${computerCardProfile.alias} has defeated me!`);
                                        if (playerCards.length === 0) {
                                          results(false);
                                        }
                                      }
                                    }, 0.1);
                                  }, 1000);
                                } else if (
                                  computerCardProfile.atk! < playerCardProfile.def!
                                ) {
                                  // If computer doens't defeat me
                                  const pointsLeft = playerCardProfile.def! - computerCardProfile.atk!;
                                  setTimeout(() => {
                                    const stopInterval = setInterval(() => {
                                      if (playerCardProfile.def !== undefined) {
                                        --playerCardProfile.def;
                                      }
                                      if (playerDef) {
                                        playerDef.innerText = playerCardProfile.def?.toString() ?? "0";
                                      }
                                      playerCard?.classList.toggle("in-attack");
                                      if (playerCardProfile.def === pointsLeft) {
                                        playerCard?.classList.remove("in-attack");
                                        clearInterval(stopInterval);
                                        playTypewriter(`I got sol lucky my ${playerCardProfile.alias} survived!`);
                                        if (
                                          playerCardProfile.atk! >= computerCardProfile.def!
                                        ) {
                                          // If i defeat computer
                                          setTimeout(() => {
                                            const stopInterval = setInterval(() => {
                                              if (computerCardProfile.def !== undefined) {
                                                --computerCardProfile.def;
                                              }
                                              if (computerDef) {
                                                computerDef.innerText = computerCardProfile.def?.toString() ?? "0";
                                              }
                                              computerCard?.classList.toggle("in-attack");
                                              if (computerCardProfile.def === 0) {
                                                const indexCard =
                                                  computerCards.findIndex(
                                                    (card) =>
                                                      card.name ===
                                                      computerCardProfile.alias
                                                  );
                                                computerCards.splice(indexCard, 1);
                                                computerCard?.classList.add(
                                                  "fade-out"
                                                );
                                                computerCard?.classList.remove(
                                                  "in-attack"
                                                );
                                                computerCard?.remove();
                                                if (computerAtk) {
                                                  computerAtk.innerText = "0";
                                                }
                                                if (computerDef) {
                                                  computerDef.innerText = "0";
                                                }
                                                clearInterval(stopInterval);
                                                playTypewriter(`Yes i defeated your ${computerCardProfile.alias}!`);
                                                if (computerCards.length === 0) {
                                                  results(true);
                                                }
                                                computerMove();
                                              }
                                            }, 0.1);
                                          }, 1000);
                                        }
                                      }
                                    }, 0.1);
                                  }, 1000);
                                }
                              }
                            }, 0.1);
                          }, 1000);
                        }
                      });





                      if (playerCardProfile.atk! >= computerCardProfile.def!) {
                        // If i defeat computer
                        setTimeout(() => {
                          const stopInterval = setInterval(() => {
                            if (computerCardProfile.def !== undefined) {
                              --computerCardProfile.def;
                            }
                            if (computerDef) {
                              computerDef.innerText = computerCardProfile.def?.toString() ?? "0";
                            }
                            computerCard?.classList.toggle("in-attack");
                            if (computerCardProfile.def === 0) {
                              const indexCard = computerCards.findIndex(
                                (card) => card.name === computerCardProfile.alias
                              );
                              computerCards.splice(indexCard, 1);
                              computerCard?.classList.add("fade-out");
                              computerCard?.classList.remove("in-attack");
                              computerCard?.remove();
                              if (computerAtk) {
                                computerAtk.innerText = "0";
                              }
                              if (computerDef) {
                                computerDef.innerText = "0";
                              }
                              clearInterval(stopInterval);
                              playTypewriter(`I defeated your ${computerCardProfile.alias}!`);

                              if (computerCards.length === 0) {
                                results(true);
                              }
                              computerMove();
                            }
                          }, 0.1);
                        }, 1000);
                      }
                    }
                  }, 0.1);
                }, 1000);
              }////
            }, { once: true });


          }
        }, 0.1);
      }, 1000);
    }
  }
}

// this code is for when i defeat the computer and its the computers turn

function computerMove() {
  const playerCard = document.querySelector<HTMLImageElement>(".player-battle > img");
  const playerDeck = document.querySelectorAll<HTMLImageElement>(".player-card > img");
  if (computerCards.length) {
    const randomCardIndex = Math.floor(Math.random() * computerCards.length);
    const img = document.createElement("img");
    if (computerCards.length && playerCards.length)
      img.src = computerCards[randomCardIndex]?.card_images[0]?.image_url.toString() ?? "";
    computerBattleDiv?.append(img);
    const pickedCard = computerCards.find(
      (e) => e.card_images[0]?.image_url === img.src
    );
    if (pickedCard) {
      computerCardProfile.getCard(pickedCard);
      playTypewriter(`Nice pick ${pickedCard.name}`);
    }
    if (computerAtk) {
      computerAtk.innerText = computerCardProfile.atk?.toString() ?? "0";
    }
    if (computerDef) {
      computerDef.innerText = computerCardProfile.def?.toString() ?? "0";
    }
    const defaultCards = document.querySelectorAll<HTMLImageElement>(".computer-card > img");
    const randomIndex = Math.floor(Math.random() * defaultCards.length);
    defaultCards[randomIndex]?.remove();

    if (computerCardProfile.atk! >= playerCardProfile.def!) {
      //if computer defeats me
      setTimeout(() => {
        const stopInterval = setInterval(() => {
          if (playerCardProfile.def !== undefined) {
            --playerCardProfile.def;
          }
          if (playerDef) {
            playerDef.innerText = playerCardProfile.def?.toString() ?? "0";
          }
          playerCard?.classList.toggle("in-attack");
          if (playerCardProfile.def === 0) {
            playerCard?.classList.add("fade-out");
            playerCard?.classList.remove("in-attack");
            playerCard?.remove();
            const indexCard = playerCards.findIndex(
              (card) => card.name === playerCardProfile.alias
            );
            playerCards.splice(indexCard, 1);
            if (playerAtk) {
              playerAtk.innerText = "0";
            }
            if (playerDef) {
              playerDef.innerText = "0";
            }
            playerDeck.forEach((card) => {
              card.classList.remove("disabled");
            });
            points?.classList.add("computer-div-display");
            clearInterval(stopInterval);
            playTypewriter(`No!! your ${computerCardProfile.alias} has defeated me!`);

            if (playerCards.length === 0) {
              results(false);
            }
          }
        }, 0.1);
      }, 2000);
    } else if (computerCardProfile.atk! < playerCardProfile.def!) {
      //if computer doesnt defeat me
      const pointsLeft = playerCardProfile.def! - computerCardProfile.atk!;
      setTimeout(() => {
        const stopInterval = setInterval(() => {
          if (playerCardProfile.def !== undefined) {
            --playerCardProfile.def;
          }
          if (playerDef) {
            playerDef.innerText = playerCardProfile.def?.toString() ?? "0";
          }
          playerCard?.classList.toggle("in-attack");
          if (playerCardProfile.def === pointsLeft) {
            playerCard?.classList.remove("in-attack");
            clearInterval(stopInterval);
            playTypewriter(`So close but my ${playerCardProfile.alias} survived!`);
            playGame();
          }
        }, 0.1);
      }, 2000);
    }
  }
}

declare const axios: {
  get: <T>(url: string) => Promise<{ data: { data: T } }>;
};

startGame?.addEventListener("click", async (): Promise<void> => {
  startModal?.classList.add("hidden-modal");
  overlayStart?.classList.add("hidden");
  await fetchApi();
});

async function fetchApi(): Promise<void> {
  try {
    const resp = await axios.get<YuGiOhCard[]>(
      "https://db.ygoprodeck.com/api/v7/cardinfo.php?type=Normal%20Monster&def=gte10&atk=gte10"
    );
    randomizedCards(resp.data.data);
  } catch (error) {
    if (parentElement) {
      const childrenToSelect = parentElement.querySelectorAll<HTMLElement>(':not(.error-div)')
      childrenToSelect.forEach(node => node.innerText = '')
    }
    const errorHeading = document.querySelector<HTMLHeadingElement>(".error-div > h1");
    const errorText = document.querySelector<HTMLParagraphElement>(".error-div > p");

    if (errorHeading) errorHeading.innerText = '500 - Server Error';
    if (errorText) errorText.innerText = 'Sorry please try again later.';
  }
}