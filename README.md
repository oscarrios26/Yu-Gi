# Project Overview

## Project Name

<a href="https://cosmic-druid-189890.netlify.app/">Yu-Gi</a>

## Project Description

An app for all Yu-Gi-Oh fanatics with an API containing thousands of cards that you can view and save to your favorites, plus a battling game.

## API and Data Sample
API URL: https://db.ygoprodeck.com/api/v7/cardinfo.php
```
[0]:
  tk: 1250
  attribute: "WATER"
  card_images: Array(1)
    0: id: 11714098
       image_url: "https://images.ygoprodeck.com/images/cards/11714098.jpg"
       image_url_cropped: "https://images.ygoprodeck.com/images/cards_cropped/11714098.jpg"
       image_url_small: "https://images.ygoprodeck.com/images/cards_small/11714098.jpg" [
    [Prototype]
    ]: Object
    length: 1[[Prototype]]: Array(0)
  card_prices: Array(1)
    0: amazon_price: "0.50"
       cardmarket_price: "0.00"
       coolstuffinc_price: "0.00"
       ebay_price: "10.00"
       tcgplayer_price: "0.00" [
    [Prototype]
    ]: Object
    length: 1[[Prototype]]: Array(0)
  def: 2100
  desc: "A huge turtle that has existed for more than 30,000 years."
  frameType: "normal"
  id: 11714098
  level: 5
  name: "30,000-Year White Turtle"
  race: "Aqua"
  type: "Normal Monster"
  ygoprodeck_url: "https://ygoprodeck.com/card/30-000-year-white-turtle-1012"
```

## Wireframes

<img width="1319" alt="Screen Shot 2023-11-12 at 11 13 43 PM" src="https://github.com/oscarrios26/Yu-Gi/assets/92955104/14da5e76-fe2b-4cb2-a3af-e8dbf7739c93">

#### MVP

- Fetch api to render data into the DOM.
- Work with Axios and Asynchronous functions.
- Make a screen for filtering cards and saving them to localstorage, a screen for viewing your saved cards and for the game.
- Add responsive design for better user experience on mobile and computer.

## Project Schedule

| Day            | Deliverable                                                                  | Status |
| -------------- | ---------------------------------------------------------------------------- | ------ |
| November 23    | Wireframes                                                                   |
| November 24    | Html and CSS for home screen                                                 |
| November 18-19 | Build collection screen for filtering cards and saving them in localstorage. |        |
| November 14    | Html and CSS for game screen and Fetch api using axios library.              |
| November 15-17 | Manipulate the DOM and write logic for game screen.                          |
| November 21-22 | Debugging and cleaning code.                                                 |

## Code Snippet

```
const AZ = (arr) => arr.sort((a, b) => a.name.localeCompare(b.name));

const ZA = (arr) => arr.sort((a, b) => b.name.localeCompare(a.name));

const ascending = (arr) => arr.sort((a, b) => a.atk - b.atk);

const descending = (arr) => arr.sort((a, b) => b.atk - a.atk);

select.addEventListener("change", (e) => {
	let cards = document.querySelectorAll(".cards-sect img");
	let parseCards = getLocalStorage();
	switch (e.target.value) {
		case "name-ascending":
			let sortedAZ = AZ(parseCards);
			cards.forEach((e) => e.remove());
			sortedAZ.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				cardSect.appendChild(img);
			});
			deleteCard();
			break;
		case "name-descending":
			let sortedZA = ZA(parseCards);
			cards.forEach((e) => e.remove());
			sortedZA.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				cardSect.appendChild(img);
			});
			deleteCard();
			break;
		case "spell-card":
			let spellCards = parseCards.filter((card) => {
				return card.type === "Spell Card";
			});
			let spellAZ = AZ(spellCards);
			cards.forEach((e) => e.remove());
			spellAZ.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				cardSect.appendChild(img);
			});
			deleteCard();
			break;
		case "trap-card":
			let trapCards = parseCards.filter((card) => {
				return card.type === "Trap Card";
			});
			let trapAZ = AZ(trapCards);
			cards.forEach((e) => e.remove());
			trapAZ.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				cardSect.appendChild(img);
			});
			deleteCard();
			break;
		case "atk-ascending":
			let monsterCardAsc = parseCards.filter((card) => {
				return card.type !== "Trap Card";
			});
			monsterCardAsc = monsterCardAsc.filter((card) => {
				return card.type !== "Spell Card";
			});
			let monsterAsc = ascending(monsterCardAsc);
			cards.forEach((e) => e.remove());
			monsterAsc.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				cardSect.appendChild(img);
			});
			deleteCard();
			break;
		case "atk-descending":
			let monsterCardDesc = parseCards.filter((card) => {
				return card.type !== "Trap Card";
			});
			monsterCardDesc = monsterCardDesc.filter((card) => {
				return card.type !== "Spell Card";
			});
			let monsterDesc = descending(monsterCardDesc);
			cards.forEach((e) => e.remove());
			monsterDesc.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				cardSect.appendChild(img);
			});
			deleteCard();
			break;
		case "default":
			cards.forEach((e) => e.remove());
			parseCards.forEach((e) => {
				let img = document.createElement("img");
				img.src = e.card_images[0].image_url;
				cardSect.appendChild(img);
			});
			deleteCard();
			break;
	}
});

```
