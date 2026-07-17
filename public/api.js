async function fetchJson(url, options = {}) {
  const response = await fetch(url, options);

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Something went wrong.");
  }

  return result;
}

// ==========================
// Characters
// ==========================

function getCharacters() {
  return fetchJson("/api/characters");
}

function getCharacterById(characterId) {
  return fetchJson(`/api/characters/${characterId}`);
}

function getCharacterInventory(characterId) {
  return fetchJson(`/api/characters/${characterId}/inventory`);
}

// ==========================
// Dungeons
// ==========================

function getDungeons() {
  return fetchJson("/api/dungeons");
}

function getDungeonById(dungeonId) {
  return fetchJson(`/api/dungeons/${dungeonId}`);
}

function getDungeonEnemies(dungeonId) {
  return fetchJson(`/api/dungeons/${dungeonId}/enemies`);
}

function rewardCombatApi(characterId, dungeonId) {
  return fetchJson("/api/combat/reward", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      characterId: Number(characterId),
      dungeonId: Number(dungeonId),
    }),
  });
}
// ==========================
// Enemies
// ==========================

function getEnemies() {
  return fetchJson("/api/enemies");
}
// ==========================
// Quests
// ==========================

function getQuests() {
  return fetchJson("/api/quests");
}

function getQuestById(questId) {
  return fetchJson(`/api/quests/${questId}`);
}

function completeQuestApi(characterId, questId) {
  return fetchJson("/api/quests/complete", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      characterId: Number(characterId),
      questId: Number(questId),
    }),
  });
}

// ==========================
// Items
// ==========================

function getItems() {
  return fetchJson("/api/items");
}

function getItemById(itemId) {
  return fetchJson(`/api/items/${itemId}`);
}

// ==========================
// Shop
// ==========================

function getShop() {
  return fetchJson("/api/shop");
}

function buyShopItem(characterId, shopId) {
  return fetchJson("/api/shop/buy", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      characterId: Number(characterId),
      shopId: Number(shopId),
    }),
  });
}

// ==========================
// Events
// ==========================

function getEvents() {
  return fetchJson("/api/events");
}

function getRandomEvent() {
  return fetchJson("/api/events/random");
}

function resetGameApi() {
  return fetchJson("/api/reset", {
    method: "POST",
  });
}
