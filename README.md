# **Yu-Gi-Oh!**

> An interactive, responsive multi-page web application built with **TypeScript** and deployed on **Netlify** that combines a **Dynamic Card Battle Game** with a **Card Collection Manager** powered by the YGOPRODeck API and browser `localStorage`.

## **Live Demo & Deployment**

<ul>
  <li><strong>Live Application:</strong> <a href="https://netlify.app" target="_blank" rel="noopener noreferrer">yu-gi-battle.netlify.app</a></li>
  <li><strong>Repository:</strong> <a href="https://github.com/oscarrios26/Yu-Gi" target="_blank" rel="noopener noreferrer">github.com/oscarrios26/Yu-Gi</a></li>
</ul>

* **Hosting & CI/CD:** Deployed on **Netlify** with automated builds and production deploys powered by **GitHub Actions**.

## **Screenshots**

## **Screenshots**


| Start Screen | Dynamic Card Battle Game | Card Collection Manager |
| :---: | :---: | :---: |
| <img width="250" alt="Yu-Gi 4" src="https://github.com/user-attachments/assets/2118f14e-1840-444c-9ed8-11b2124e1136" /> | <img width="250" alt="Dynamic Card Battle Game" src="https://github.com/user-attachments/assets/e2d9d724-9501-4f10-9b91-7c813718ee8b" /> | <img width="250" alt="Card Collection Manager" src="https://github.com/user-attachments/assets/8a283f34-4cb4-4e4b-80c2-6d184b67848f" /> |


## **Core Features**

* **1. Dynamic Card Battle Game**
  * **Turn-Based AI Duels:** Draw Normal Monster cards from the API pool (`type=Normal Monster`, `atk>=10`, `def>=10`) and battle against a computer opponent.
  * **Real-Time Combat & Life Points:** Calculates Attack vs. Defense stats, updates player and opponent Life Points dynamically, and displays contextual battle commentary.
  * **Interactive Modals & Controls:** Features round-by-round state management, card click locking during opponent turns, and win/loss result modals.

* **2. Card Collection Manager**
  * **Live Search & Autocomplete:** Search for official Yu-Gi-Oh! cards in real time with an autocomplete dropdown and loading state indicator.
  * **Persistent `localStorage` Saving:** Add cards to your personal collection stored in browser `localStorage` so your cards remain saved across sessions.
  * **Multi-Option Sorting:** Sort your saved collection alphabetically by name (A–Z / Z–A) or by Attack (ATK) points (ascending/descending), with automatic filtering for Spell and Trap cards.
  * **Modal-Confirmed Deletion:** Click any saved card to remove it from both the UI and `localStorage` through a confirmation modal.

* **Cross-Device & Deployment Highlights**
  * **Type-Safe Architecture:** Built with TypeScript interfaces for API card payloads, stats, and DOM state management.
  * **Responsive Design:** Custom SCSS layouts and media queries optimized for desktop monitors, tablets (iPad), and mobile phones in both portrait and landscape orientations.
  * **Automated CI/CD:** Configured with GitHub Actions to build and deploy updates directly to Netlify.

## **Tech Stack**

* **Frontend:** TypeScript, JavaScript (ES6+), HTML5, SCSS / CSS3
* **Build Tool:** Vite (Multi-Page Rollup Configuration)
* **API & HTTP Client:** YGOPRODeck API, Axios
* **Storage:** Browser `localStorage`
* **Hosting & CI/CD:** Netlify, GitHub Actions

## **API Integration**

> This application uses **Axios** with TypeScript interfaces to fetch Normal Monster card data (including ATK/DEF stats, levels, attributes, and card artwork) from the **YGOPRODeck v7 API** using filtered query parameters:

>
> `GET https://ygoprodeck.com`

* **`type=Normal Monster`**: Ensures retrieved cards are battle-capable Normal Monsters.
* **`atk=gte10` & `def=gte10`**: Filters out cards without valid battle stats (`ATK >= 10` and `DEF >= 10`).

## **CI/CD & Netlify Deployment**

> This project is hosted on **Netlify** and uses **GitHub Actions** to automate the build and deployment pipeline:

* **Automated Builds:** Pushing code to the repository triggers a GitHub Actions workflow that installs dependencies via `npm ci`, compiles TypeScript, and generates a production bundle with Vite (`npm run build`).
* **Automated Production Deploys:** Once the build succeeds, the workflow automatically deploys the production bundle to **Netlify** via `netlify-cli` using encrypted repository secrets.

## **Project Structure**

### Root & Configuration
* `index.html` — Main landing entry point
* `game/index.html` — Dynamic Card Battle Game page
* `collection/index.html` — Card Collection Manager page
* `netlify.toml` — Netlify build and deployment configuration
* `tsconfig.json` — TypeScript compiler configuration
* `vite.config.js` — Multi-page Vite configuration
* `package.json` — Project scripts and dependencies
* **Source & Automation**
  * `.github/workflows/` — GitHub Actions CI/CD deployment pipeline
  * `src/` — TypeScript game & collection logic, API interfaces, and SCSS stylesheets

## **Future Improvements**

* Allow players to battle using the custom decks they build in the Collection Manager.
* Expand battle mode to include Effect Monsters, Spell cards, and Trap cards.
* Add sound effects and card battle animations.



