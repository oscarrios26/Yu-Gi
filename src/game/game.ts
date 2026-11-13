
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
const playerDivDisplay = document.querySelector<HTMLElement>(".player-atk-div");
const computerDivDisplay = document.querySelector<HTMLElement>(".computer-atk-div");
const defaultCardsPlay = document.querySelectorAll<HTMLImageElement>(".player-card > img");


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


let typewriterInterval: number | null = null;

function playTypewriter(sentence: string, isBtn: boolean, didLose: boolean = false) {
  if (!parentElement) return;

  if (didLose) {
    defaultCardsPlay.forEach((card) => {
      (card as HTMLElement).style.pointerEvents = "";
    });

  }


  nextBtn!.style.display = "block";
  nextBtn!.disabled = false;

  nextBtn!.disabled = true;
  nextBtn!.style.cursor = "not-allowed";


  if (typewriterInterval !== null) {
    clearInterval(typewriterInterval);
    typewriterInterval = null;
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

  typewriterInterval = window.setInterval(() => {
    if (currentCharacterIndex < sentence.length) {
      myHeading.textContent += sentence[currentCharacterIndex];
      currentCharacterIndex++;
      nextBtn!.style.display = "block";
      nextBtn!.disabled = false;
    } else {
      if (typewriterInterval !== null) {
        clearInterval(typewriterInterval);
        typewriterInterval = null;
      }
    }
  }, typingSpeed);



}




function endGamePhrases(didWin: boolean) {
  const winMessages: string[] = [
    "I won the game, good luck next time!",
    "I am victorious!",
    "I won the duel!",
    "I defeated my opponent!",
    "I pulled off a flawless victory!",
    "I am the champion!",
    "I outsmarted the competition!",
    "Game over — I won!"
  ];

  const loseMessages: string[] = [
    "Close match, but I came up short.",
    "I was defeated!",
    "I lost the duel!",
    "My opponent outsmarted me!",
    "I ran out of cards points!",
    "Game over — I lost!",
    "I took a tough defeat!",
    "I couldn't pull off the win this time!"
  ];

  const messages = didWin ? winMessages : loseMessages;
  const randomIndex = Math.floor(Math.random() * messages.length);
  const selectedMessage = messages[randomIndex] ?? (didWin ? "I won the game!" : "I lost the game!");

  nextBtn!.innerText = "Play Again";
  nextBtn?.addEventListener("click", () => {
    window.location.reload();
  }, { once: true });

  playTypewriter(selectedMessage, true);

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

  defaultCardsPlay.forEach((card) => {
    (card as HTMLElement).style.pointerEvents = "none";
  });


  const shortYugiohPhrases = [
    "Duel Disks ready! Draw your cards, summon your monsters, and let’s duel!",
    "Welcome to the arena! Trust the Heart of the Cards and fight!",
    "It’s time to duel! Draw your destiny and unleash your beasts!",
    "Decks shuffled! Draw your five and let the Shadow Game begin!",
    "Your move, Duelist! Summon your warriors and conquer!",
    "The duel begins! Draw your cards and take the field!",
    "Ready your deck! Draw five and let the match begin!"
  ];
  playTypewriter(shortYugiohPhrases[Math.floor(Math.random() * shortYugiohPhrases.length)] ?? "Ready your deck! Draw five and let the match begin!", true);

  nextBtn?.addEventListener("click", () => {
    const duelistStartPhrases: string[] = [
      "Five cards in hand, and zero doubt in my heart! Step onto the field and duel me!",
      "My strategy is already taking shape! Five cards ready—let the clash begin!",
      "The Heart of the Cards has blessed my draw! Prepare yourself, Duelist!",
      "My five warriors stand ready! Show me what your deck can do!",
      "Opening hand locked! I’ll protect my Life Points and claim this duel!",
      "My deck and I fight as one! Five cards ready—it’s time to duel!"
    ];
    playTypewriter(duelistStartPhrases[Math.floor(Math.random() * duelistStartPhrases.length)] ?? "My hand is complete! Five monsters stand ready to defend my honor. Let the battle phase begin!", true);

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

  const opponentDrawFirstPersonPhrases = (pickedCard?: { name: string }): string[] => [
    `My opponent draws ${pickedCard?.name}!`,
    `I see ${pickedCard?.name} enter my opponent's hand!`,
    `He just drew ${pickedCard?.name}—I need to stay on guard!`,
    `My rival pulls ${pickedCard?.name}! What's his next move?`,
    `So, he drew ${pickedCard?.name}... I won't let my guard down!`,
    `I better prepare—my opponent just added ${pickedCard?.name} to his hand!`,
    `He drew ${pickedCard?.name}! Let's see how he plays it!`,
    `My opponent smiles as he draws ${pickedCard?.name}—I have to be ready!`,
    `Trouble! I watch my rival draw ${pickedCard?.name}!`,
    `${pickedCard?.name} is in his hand now—I need a counter fast!`
  ];
  playTypewriter(opponentDrawFirstPersonPhrases(pickedCard)[Math.floor(Math.random() * opponentDrawFirstPersonPhrases(pickedCard).length)] ?? `My opponent draws ${pickedCard?.name}!`, true);

  if (pickedCard) {
    computerCardProfile.getCard(pickedCard);
    if (computerAtk) {
      computerAtk.innerText = computerCardProfile.atk?.toString() ?? "0";
    }
    if (computerDef) {
      computerDef.innerText = computerCardProfile.def?.toString() ?? "0";
    }
  }

  if (computerDivDisplay) {
    computerDivDisplay.classList.remove("div-display");
  }

  const defaultCardsComp = document.querySelectorAll<HTMLImageElement>(".computer-card > img");
  const randomIndex = Math.floor(Math.random() * defaultCardsComp.length);
  defaultCardsComp?.[randomIndex]?.remove();

  nextBtn?.addEventListener("click", () => {
    const playerTurnChoosePhrases: string[] = [
      "Now it's my turn! I choose!",
      "My move! Let's see what my deck has for me!",
      "It's my turn now—time to make my play!",
      "My turn! I pick the card that seals this duel!",
      "Now it's up to me! I make my choice!",
      "My turn begins! Let's turn the tables!",
    ];

    playTypewriter(playerTurnChoosePhrases[Math.floor(Math.random() * playerTurnChoosePhrases.length)] ?? `Now it's my turn! I choose!`, true);

    pickFirstCard();
  }, { once: true });
}

function pickFirstCard() {

  defaultCardsPlay.forEach((card) => {
    (card as HTMLElement).style.pointerEvents = "";

    card.addEventListener("click", (e: Event) => {
      const target = e.target as HTMLImageElement;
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
      if (playerDivDisplay) {
        playerDivDisplay.classList.remove("div-display");
      }
      const img = document.createElement("img");
      img.src = target.src;
      if (playerChosenCard) {
        playerChosenCard.append(img);
      }
      card.remove();
      defaultCardsPlay.forEach((card) => {
        (card as HTMLElement).style.pointerEvents = "none";
      });
      nextBtn?.addEventListener("click", () => {
        const playerDrawAliasPhrases = (playerCardProfile: { alias: string }): string[] => [
          `I place my faith in the heart of the cards! I draw! ${playerCardProfile.alias}`,
          `My deck won't let me down! I draw! ${playerCardProfile.alias}`,
          `Everything rides on this draw! Come forth, ${playerCardProfile.alias}!`,
          `I trust my deck with everything I've got! I draw! ${playerCardProfile.alias}`,
          `Show me the path to victory! I draw! ${playerCardProfile.alias}`,
          `The heart of the cards guides my hand! I draw! ${playerCardProfile.alias}`
        ];

        playTypewriter(playerDrawAliasPhrases(playerCardProfile)[Math.floor(Math.random() * playerDrawAliasPhrases(playerCardProfile).length)] ?? `I place my faith in the heart of the cards! I draw! ${playerCardProfile.alias}`, true);
        nextBtn?.addEventListener("click", () => {
          playTypewriter(`${playerCardProfile.alias} attack!!`, true);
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
            const indexCard = computerCards.findIndex((card) => card.name === computerCardProfile.alias);
            computerCards.splice(indexCard, 1);
            computerCard?.remove();
            if (computerAtk) {
              computerAtk.innerText = '0';
            }
            if (computerDef) {
              computerDef.innerText = '0';
            }
            clearInterval(stopInterval);
            const destroyOpponentCardPhrases = (computerCardProfile: { alias: string }): string[] => [
              `Your ${computerCardProfile.alias} has been destroyed! My monsters rule this field!`,
              `That’s the end for your ${computerCardProfile.alias}! Nothing stands in my way!`,
              `My attack shatters your ${computerCardProfile.alias}! Clear the field!`,
              `Your ${computerCardProfile.alias} couldn't withstand my power! What's your next move?`,
              `Say goodbye to your ${computerCardProfile.alias}! Your defenses are crumbling!`,
              `Your ${computerCardProfile.alias} is finished! My victory draws closer!`,
            ];

            playTypewriter(destroyOpponentCardPhrases(computerCardProfile)[Math.floor(Math.random() * destroyOpponentCardPhrases(computerCardProfile).length)] ?? `Your ${computerCardProfile.alias} has been destroyed! Send it straight to the Graveyard!`, true);
            nextBtn?.addEventListener("click", () => {
              if (computerCards.length === 0) {
                endGamePhrases(true);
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
            const nearMissPhrases = (computerCardProfile: { def: number | string }): string[] => [
              `Oh no, so close! I left you at ${computerCardProfile.def} health!`,
              `Are you kidding me?! Your monster is hanging on with ${computerCardProfile.def} defense!`,
              `So close! Just ${computerCardProfile.def} points left—you won't survive my next turn!`,
              `Just ${computerCardProfile.def} points away from wiping you out! That was way too close!`,
              `No way! Your monster survived with ${computerCardProfile.def} health left!`,
              `I almost had you! You're clinging to ${computerCardProfile.def} points!`,
              `That should have finished it! You're sitting at ${computerCardProfile.def} health!`
            ];

            const randomPhrase = nearMissPhrases(computerCardProfile)[Math.floor(Math.random() * nearMissPhrases(computerCardProfile).length)];
            playTypewriter(randomPhrase ?? "So close! You barely survived!", true);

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
                      const indexCard = playerCards.findIndex((card) => card.name === playerCardProfile.alias);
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
                      clearInterval(stopInterval);
                      const playerMonsterDefeatedPhrases = (playerCardProfile: { alias: string }): string[] => [
                        `Oh no! You defeated my ${playerCardProfile.alias}!`,
                        `No way! My ${playerCardProfile.alias} has fallen!`,
                        `Argh! You wiped out my ${playerCardProfile.alias}—I need a new plan!`,
                        `My ${playerCardProfile.alias} couldn't hold the line! This isn't over yet!`,
                        `Impossible! You actually took down my ${playerCardProfile.alias}!`,
                        `My ${playerCardProfile.alias} is gone! Now I'm wide open!`,
                      ];

                      const randomPhrase = playerMonsterDefeatedPhrases(playerCardProfile)[
                        Math.floor(Math.random() * playerMonsterDefeatedPhrases(playerCardProfile).length)
                      ];
                      playTypewriter(randomPhrase ?? `Oh no! You defeated my ${playerCardProfile.alias}!`, true, true);
                      if (playerCards.length === 0) {
                        endGamePhrases(false);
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
                      playTypewriter(`nice try but my ${playerCardProfile.alias} survived!`, true);
                      if (playerCardProfile.atk! < computerCardProfile.def!) {
                        // If i dont defeat the computer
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
                                playTypewriter(`I was so close but your ${computerCardProfile.alias} survived! with ${computerCardProfile.def} points left`, true);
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
                                          const indexCard = playerCards.findIndex((card) => card.name === playerCardProfile.alias);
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
                                          clearInterval(stopInterval);
                                          playTypewriter(`No!! your ${computerCardProfile.alias} has defeated me!`, true);
                                          if (playerCards.length === 0) {
                                            endGamePhrases(false);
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
                                          playTypewriter(`I got so lucky my ${playerCardProfile.alias} survived!`, true);
                                          if (playerCardProfile.atk! >= computerCardProfile.def!) {
                                            // If i defeat computer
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
                                                    const indexCard = computerCards.findIndex((card) => card.name === computerCardProfile.alias);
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
                                                    playTypewriter(`Yes i defeated your ${computerCardProfile.alias}!`, true);
                                                    if (computerCards.length === 0) {
                                                      endGamePhrases(true);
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
                              const indexCard = computerCards.findIndex((card) => card.name === computerCardProfile.alias);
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
                              playTypewriter(`I defeated your ${computerCardProfile.alias}!`, true);

                              if (computerCards.length === 0) {
                                endGamePhrases(true);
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
      playTypewriter(`Nice pick ${pickedCard.name}`, true);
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
              const indexCard = playerCards.findIndex((card) => card.name === playerCardProfile.alias);
              playerCards.splice(indexCard, 1);
              if (playerAtk) {
                playerAtk.innerText = "0";
              }
              if (playerDef) {
                playerDef.innerText = "0";
              }
              clearInterval(stopInterval);
              playTypewriter(`No!! your ${computerCardProfile.alias} has defeated me!`, true, true);

              if (playerCards.length === 0) {
                endGamePhrases(false);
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
              clearInterval(stopInterval);
              playTypewriter(`So close but my ${playerCardProfile.alias} survived!`, true);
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