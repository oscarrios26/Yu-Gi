const home = document.querySelector(".start-home-btn");
const startGame = document.querySelector(".start-btn");
const startModal = document.querySelector(".start-modal");
const overlayStart = document.querySelector(".overlay-start");
const playerCard1 = document.querySelector(".player-card1");
const playerCard2 = document.querySelector(".player-card2");
const playerCard3 = document.querySelector(".player-card3");
const playerCard4 = document.querySelector(".player-card4");
const playerCard5 = document.querySelector(".player-card5");
const computerBattleDiv = document.querySelector(".computer-battle");
const playerChosenCard = document.querySelector(".player-battle");
const playerAtk = document.querySelector(".player-atk");
const playerDef = document.querySelector(".player-def");
const computerAtk = document.querySelector(".computer-atk");
const computerDef = document.querySelector(".computer-def");
const points = document.querySelector(".player-atk-div");
const modal = document.querySelector(".modal");
const modalTitle = document.querySelector(".modal-title");
const overlay = document.querySelector(".overlay");
const playBtn = document.querySelector(".play-btn");
const homeBtn = document.querySelector(".home-btn");
const playerCards = [];
const computerCards = [];
const playerCardProfile = {
    alias: "",
    atk: undefined,
    def: undefined,
    getCard: function (card) {
        this.alias = card.name;
        this.atk = card.atk;
        this.def = card.def;
    },
};
const computerCardProfile = {
    alias: "",
    atk: undefined,
    def: undefined,
    getCard: function (card) {
        this.alias = card.name;
        this.atk = card.atk;
        this.def = card.def;
    },
};
home.addEventListener("click", () => {
    window.open("../index.html", "_self");
});
const openModal = (text) => {
    const playAgainBtn = document.querySelector(".play-btn");
    const homeBtn = document.querySelector(".home-btn");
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
function randomizedCards(cards) {
    const monsterCards = cards.filter((card) => card.type === "Normal Monster" && card.atk !== 0 && card.def !== 0);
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
    getPlayerCards(monsterCards, playerIndexes, computerIndexes);
}
function getPlayerCards(monsterCards, playerIndexes, computerIndexes) {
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
    getComputerCards(monsterCards, computerIndexes);
}
function getComputerCards(monsterCards, computerIndexes) {
    const defaultCardsPlay = document.querySelectorAll(".player-card > img");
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
    const pickedCard = computerCards.find((e) => e.card_images[0]?.image_url === img.src);
    if (pickedCard) {
        computerCardProfile.getCard(pickedCard);
        if (computerAtk) {
            computerAtk.innerText = computerCardProfile.atk?.toString() ?? "0";
        }
        if (computerDef) {
            computerDef.innerText = computerCardProfile.def?.toString() ?? "0";
        }
    }
    const defaultCardsComp = document.querySelectorAll(".computer-card > img");
    const randomIndex = Math.floor(Math.random() * defaultCardsComp.length);
    defaultCardsComp?.[randomIndex]?.remove();
    pickFirstCard();
    defaultCardsPlay.forEach((card) => {
        card.classList.remove("disabled");
    });
}
function pickFirstCard() {
    const defaultCardsPlay = document.querySelectorAll(".player-card > img");
    defaultCardsPlay.forEach((card) => {
        card.addEventListener("click", (e) => {
            const target = e.target;
            const pickedCard = playerCards.find((e) => e.card_images[0]?.image_url === card.src);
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
            defaultCardsPlay.forEach((card) => {
                card.classList.add("disabled");
            });
            playGame();
        });
    });
}
function playGame() {
    const computerCard = document.querySelector(".computer-battle > img");
    const playerCard = document.querySelector(".player-battle > img");
    const playerDeck = document.querySelectorAll(".player-card > img");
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
                        if (computerCards.length === 0) {
                            openModal("Congrats you won!!");
                        }
                        computerMove();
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
                        if (computerCardProfile.atk >= playerCardProfile.def) {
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
                                        playerDeck.forEach((card) => {
                                            card.classList.remove("disabled");
                                        });
                                        clearInterval(stopInterval);
                                        if (playerCards.length === 0) {
                                            openModal("Sorry you lost!");
                                        }
                                    }
                                }, 0.1);
                            }, 1000);
                        }
                        else if (computerCardProfile.atk < playerCardProfile.def) {
                            // If computer doens't defeat me in second move
                            const pointsLeft = playerCardProfile.def - computerCardProfile.atk;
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
                                        if (playerCardProfile.atk < computerCardProfile.def) {
                                            // If i dont defeat the computer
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
                                                        if (computerCardProfile.atk >= playerCardProfile.def) {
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
                                                                        playerDeck.forEach((card) => {
                                                                            card.classList.remove("disabled");
                                                                        });
                                                                        clearInterval(stopInterval);
                                                                        if (playerCards.length === 0) {
                                                                            openModal("Sorry you lost!");
                                                                        }
                                                                    }
                                                                }, 0.1);
                                                            }, 1000);
                                                        }
                                                        else if (computerCardProfile.atk < playerCardProfile.def) {
                                                            // If computer doens't defeat me
                                                            const pointsLeft = playerCardProfile.def - computerCardProfile.atk;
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
                                                                        if (playerCardProfile.atk >= computerCardProfile.def) {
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
                                                                                        const indexCard = computerCards.findIndex((card) => card.name ===
                                                                                            computerCardProfile.alias);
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
                                                        }
                                                    }
                                                }, 0.1);
                                            }, 1000);
                                        }
                                        if (playerCardProfile.atk >= computerCardProfile.def) {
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
                        } ////
                    }
                }, 0.1);
            }, 1000);
        }
    }
}
// this code is for when i defeat the computer and its the computers turn
function computerMove() {
    const playerCard = document.querySelector(".player-battle > img");
    const playerDeck = document.querySelectorAll(".player-card > img");
    if (computerCards.length) {
        const randomCardIndex = Math.floor(Math.random() * computerCards.length);
        const img = document.createElement("img");
        if (computerCards.length && playerCards.length)
            img.src = computerCards[randomCardIndex]?.card_images[0]?.image_url.toString() ?? "";
        computerBattleDiv?.append(img);
        const pickedCard = computerCards.find((e) => e.card_images[0]?.image_url === img.src);
        if (pickedCard) {
            computerCardProfile.getCard(pickedCard);
        }
        if (computerAtk) {
            computerAtk.innerText = computerCardProfile.atk?.toString() ?? "0";
        }
        if (computerDef) {
            computerDef.innerText = computerCardProfile.def?.toString() ?? "0";
        }
        const defaultCards = document.querySelectorAll(".computer-card > img");
        const randomIndex = Math.floor(Math.random() * defaultCards.length);
        defaultCards[randomIndex]?.remove();
        if (computerCardProfile.atk >= playerCardProfile.def) {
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
                        const indexCard = playerCards.findIndex((card) => card.name === playerCardProfile.alias);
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
                        if (playerCards.length === 0) {
                            openModal("Sorry you lost!");
                        }
                    }
                }, 0.1);
            }, 2000);
        }
        else if (computerCardProfile.atk < playerCardProfile.def) {
            //if computer doesnt defeat me
            const pointsLeft = playerCardProfile.def - computerCardProfile.atk;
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
                        playGame();
                    }
                }, 0.1);
            }, 2000);
        }
    }
}
startGame?.addEventListener("click", async () => {
    startModal?.classList.add("hidden-modal");
    overlayStart?.classList.add("hidden");
    await fetchApi();
});
async function fetchApi() {
    try {
        const resp = await axios.get("https://db.ygoprodeck.com/api/v7/cardinfo.php");
        randomizedCards(resp.data.data);
    }
    catch (error) {
        const parentElement = document.querySelector("main");
        if (parentElement) {
            const childrenToSelect = parentElement.querySelectorAll(':not(.error-div)');
            childrenToSelect.forEach(node => node.innerText = '');
        }
        const errorHeading = document.querySelector(".error-div > h1");
        const errorText = document.querySelector(".error-div > p");
        if (errorHeading)
            errorHeading.innerText = '500 - Server Error';
        if (errorText)
            errorText.innerText = 'Sorry please try again later.';
    }
}
export {};
//# sourceMappingURL=game.js.map