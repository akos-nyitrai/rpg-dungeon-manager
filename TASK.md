# RPG Dungeon Manager – Teamwork Project

## Story

A group of adventurers explores dangerous dungeons, fights enemies, completes quests and collects valuable equipment. Your team must create a web application that manages the party and its adventures.

## Team

- 3 developers
- 4 working days
- One shared Git repository
- Every team member must contribute code and take part in the final demo

## Technologies

- HTML
- CSS
- JavaScript
- Node.js
- Express
- Fetch API
- JSON
- DOM manipulation

## Required features

### 1. Express server

Create an Express server that:

- serves the files from the `public` folder;
- loads the provided `data.json`;
- provides API endpoints for the frontend.

### 2. Party dashboard

Display:

- number of characters;
- total party gold;
- average character level;
- number of completed quests;
- current dungeon and game difficulty.

### 3. Characters

- List every character.
- Display class, level, HP, mana, attack, defense and gold.
- Add filtering by class or level.
- Open a detailed character view.
- Display the selected character's inventory.
- Display the selected character's skills.

### 4. Dungeons and enemies

- List every dungeon.
- Display difficulty, required level and rewards.
- Display the enemies connected to the selected dungeon.
- Display the boss connected to the selected dungeon.
- Prevent characters below the required level from entering.

### 5. Quests

- List all active and completed quests.
- Resolve `dungeonId` and `rewardItemId` into real names.
- Allow a quest to be marked as completed.
- Add quest gold to a selected character.
- Add the reward item to the inventory.
- Do not allow an already completed quest to be completed again.

### 6. Random events

- Select and display one random event.
- Apply its HP, mana, gold and XP effect.
- Prevent HP, mana and gold from going below zero.
- Refresh the character information after the event.

### 7. Shop

- Display shop items with price and stock.
- Allow a selected character to buy an item.
- Check whether the character has enough gold.
- Reduce shop stock after a successful purchase.
- Add the purchased item to the character's inventory.

### 8. Error handling

- Check `response.ok` after every fetch request.
- Use `try...catch`.
- Display understandable error messages on the page.
- Return a `404` response for missing records.

## Minimum API endpoints

- `GET /api/characters`
- `GET /api/characters/:id`
- `GET /api/dungeons`
- `GET /api/dungeons/:id/enemies`
- `GET /api/quests`
- `GET /api/items`
- `GET /api/events/random`
- `GET /api/shop`

You may create additional endpoints when needed.

## Optional features

Choose from the following:

- simple battle calculation;
- character XP and level-up system;
- skill usage and mana costs;
- boss battle;
- guild pages;
- achievements;
- inventory item removal;
- healing and mana potions;
- search and advanced sorting;
- responsive design;
- saving changed data into a JSON file.

## Teamwork rules

- Create tasks before coding.
- Use separate Git branches.
- Do not work directly on `main`.
- Open pull requests.
- Review another developer's code before merging.
- Resolve merge conflicts together.
- Every developer must be able to explain the complete project.

## Suggested schedule

### Monday

- Read the specification.
- Explore the relationships inside the JSON.
- Plan pages, endpoints and responsibilities.
- Create the repository and starter files.
- Implement the first GET endpoints.

### Tuesday

- Build character, dungeon and quest views.
- Connect the frontend to the Express API.
- Add filters and detailed views.

### Wednesday

- Implement quests, events, inventory and the shop.
- Integrate all features.
- Fix bugs and improve the interface.

### Thursday

- Complete optional features.
- Test every endpoint and user action.
- Clean the code and README.
- Prepare a 10–15 minute demo.

## Definition of done

The project is complete when:

- the server starts with `npm run dev` or `npm start`;
- the frontend loads without console errors;
- required data is fetched from the team's Express API;
- IDs are resolved into meaningful names on the frontend;
- every required feature works;
- the repository has meaningful commits from all team members;
- the team presents the project together.
