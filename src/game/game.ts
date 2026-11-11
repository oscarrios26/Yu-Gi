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

const modal = document.querySelector<HTMLElement>(".modal");
const modalTitle = document.querySelector<HTMLElement>(".modal-title");
const overlay = document.querySelector<HTMLElement>(".overlay");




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

const openModal = (text: string) => {
  const playAgainBtn = document.querySelector<HTMLButtonElement>(".play-btn");
  const homeBtn = document.querySelector<HTMLButtonElement>(".home-btn");
  playAgainBtn?.addEventListener("click", () => {
    window.location.reload();
  });

  homeBtn?.addEventListener("click", () => {
    window.open("../index.html", "_self");
  });

  if (modalTitle) {
    modalTitle.innerText = text;
  }
  modal?.classList.remove("hidden");
  overlay?.classList.remove("hidden");
};


// 1. CRITICAL: Add a variable outside the function to store the active interval
let typewriterIntervalId: number | null = null;

function playTypewriter(sentence: string) {
  if (!parentElement) return;

  // 2. FIXED: If a timer is already running from an old sentence, kill it instantly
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

  // Clear out the text completely
  myHeading.textContent = "";

  let currentCharacterIndex = 0;
  const typingSpeed = 50;

  if (nextBtn) {
    nextBtn.disabled = true;
    nextBtn.style.cursor = "not-allowed";
  }

  // 3. FIXED: Assign the interval ID to your external variable
  typewriterIntervalId = window.setInterval(() => {
    if (currentCharacterIndex < sentence.length) {
      myHeading.textContent += sentence[currentCharacterIndex];
      currentCharacterIndex++;
    } else {
      // Clean up when finished normally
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
  playTypewriter('Welcome to the ultimate arena! Draw your cards, summon your monsters, and let the duel begin!');

  nextBtn?.addEventListener("click", () => {
    playTypewriter("My hand is complete! Five monsters stand ready to defend my honor. Let the battle phase begin!");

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
    // computerCardProfile.getCard(pickedCard);
    computerCardProfile.getCard({ name: 'messi', atk: 1000, def: 3000 });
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
    card.addEventListener("click", (e: Event) => {
      const target = e.target as HTMLImageElement;
      nextBtn!.disabled = false;
      nextBtn!.style.cursor = "pointer";
      const pickedCard = playerCards.find(
        (e) => e.card_images[0]?.image_url === card.src
      );

      if (pickedCard) {
        // playerCardProfile.getCard(pickedCard);
        playerCardProfile.getCard({ name: 'cr7', atk: 1000, def: 3000 });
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
      defaultCardsPlay.forEach((card) => {
        card.classList.add("disabled");
      });
      nextBtn?.addEventListener("click", () => {
        playTypewriter(`I place my faith in the heart of the cards! I draw! ${playerCardProfile.alias}`);
        nextBtn?.addEventListener("click", () => {
          playTypewriter(`${playerCardProfile.alias} attack!!`);
          nextBtn?.addEventListener("click", () => {
            playGame();
          }, { once: true });
        }, { once: true });
      }, { once: true });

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
            playTypewriter(`Your ${computerCardProfile.alias} has been destroyed! Send it straight to the Graveyard!`);
            nextBtn?.addEventListener("click", () => {
              if (computerCards.length === 0) {
                openModal("Congrats you won!!");
              }
              computerMove();
            }, { once: true });
          }
        }, 0.1);
      }, 1000);
    }
    // If i dont defeat the monster in first move
    if (playerCardProfile.atk < computerCardProfile.def) {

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


            ////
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
                        openModal("Sorry you lost!");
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
                      if (playerCardProfile.atk! < computerCardProfile.def!) {
                        // If i dont defeat the computer
                        console.log('tis is it');
                        const pointsLeft = computerCardProfile.def! - playerCardProfile.atk!;
                        nextBtn?.addEventListener("click", () => {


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
                                nextBtn?.addEventListener("click", () => {
                                  if (computerCardProfile.atk! >= playerCardProfile.def!) {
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
                                            openModal("Sorry you lost!");
                                          }
                                        }
                                      }, 0.1);
                                    }, 1000);
                                  } else if (computerCardProfile.atk! < playerCardProfile.def!) {
                                    const pointsLeft = playerCardProfile.def! - computerCardProfile.atk!;




                                    // If computer doens't defeat me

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
                                          playTypewriter(`I got so lucky my ${playerCardProfile.alias} survived!`);
                                          if (playerCardProfile.atk! >= computerCardProfile.def!) {
                                            // If i defeat computer
                                            console.log("kaka");
                                            nextBtn?.addEventListener("click", () => {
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
                                                      openModal("Congrats you won!!");
                                                    }
                                                    computerMove();
                                                  }
                                                }, 0.1);
                                              }, 1000);
                                            }, { once: true });
                                          }
                                        }
                                      }, 0.1);
                                    }, 1000);
                                  }
                                }, { once: true });

                              }
                            }, 0.1);
                          }, 1000);
                        }, { once: true });
                      }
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
                                openModal("Congrats you won!!");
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
      nextBtn?.addEventListener("click", () => {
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
                openModal("Sorry you lost!");
              }
            }
          }, 0.1);
        }, 2000);
      }, { once: true });

    } else if (computerCardProfile.atk! < playerCardProfile.def!) {
      //if computer doesnt defeat me
      nextBtn?.addEventListener("click", () => {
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
              playerDeck.forEach((card) => {
                card.classList.remove("disabled");
              });
              clearInterval(stopInterval);
              playTypewriter(`So close but my ${playerCardProfile.alias} survived!`);
              nextBtn?.addEventListener("click", () => {
                playGame();
              }, { once: true });
            }
          }, 0.1);
        }, 2000);
      }, { once: true });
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