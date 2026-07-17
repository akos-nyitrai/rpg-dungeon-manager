const express = require("express");
const path = require("path");
const gameDatabase = require("./data.json");

const originalGameDatabase = structuredClone(gameDatabase);

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ==========================
// Characters
// ==========================

app.get("/api/characters", (req, res) => {
  res.json(gameDatabase.characters);
});

app.get("/api/characters/:id", (req, res) => {
  const characterId = Number(req.params.id);

  const selectedCharacter = gameDatabase.characters.find(
    (character) => character.id === characterId,
  );

  if (!selectedCharacter) {
    return res.status(404).json({
      error: "Character not found",
    });
  }

  res.json(selectedCharacter);
});

// ==========================
// Character inventory
// ==========================

app.get("/api/characters/:id/inventory", (req, res) => {
  const characterId = Number(req.params.id);

  const selectedCharacter = gameDatabase.characters.find(
    (character) => character.id === characterId,
  );

  if (!selectedCharacter) {
    return res.status(404).json({
      error: "Character not found",
    });
  }

  const characterInventory = gameDatabase.inventory
    .filter((inventoryEntry) => inventoryEntry.characterId === characterId)
    .map((inventoryEntry) => {
      const selectedItem = gameDatabase.items.find(
        (item) => item.id === inventoryEntry.itemId,
      );

      return {
        id: inventoryEntry.id,
        quantity: inventoryEntry.quantity,
        item: selectedItem,
      };
    });

  res.json(characterInventory);
});

// ==========================
// Dungeons
// ==========================

app.get("/api/dungeons", (req, res) => {
  res.json(gameDatabase.dungeons);
});

app.get("/api/dungeons/:id", (req, res) => {
  const dungeonId = Number(req.params.id);

  const selectedDungeon = gameDatabase.dungeons.find(
    (dungeon) => dungeon.id === dungeonId,
  );

  if (!selectedDungeon) {
    return res.status(404).json({
      error: "Dungeon not found",
    });
  }
  const enemyCount = gameDatabase.enemies.filter(
    (enemy) => enemy.dungeonId === dungeonId,
  ).length;
  res.json({
    ...selectedDungeon,
    enemyCount: enemyCount,
  });
});

app.get("/api/dungeons/:id/enemies", (req, res) => {
  const dungeonId = Number(req.params.id);

  const selectedDungeon = gameDatabase.dungeons.find(
    (dungeon) => dungeon.id === dungeonId,
  );

  if (!selectedDungeon) {
    return res.status(404).json({
      error: "Dungeon not found.",
    });
  }

  const dungeonEnemies = gameDatabase.enemies.filter(
    (enemy) => enemy.dungeonId === dungeonId,
  );

  res.json(dungeonEnemies);
});
// ==========================
// Enemies
// ==========================

app.get("/api/enemies", (req, res) => {
  res.json(gameDatabase.enemies);
});

// ==========================
// Quests
// ==========================

app.get("/api/quests", (req, res) => {
  res.json(gameDatabase.quests);
});

app.get("/api/quests/:id", (req, res) => {
  const questId = Number(req.params.id);

  const selectedQuest = gameDatabase.quests.find(
    (quest) => quest.id === questId,
  );

  if (!selectedQuest) {
    return res.status(404).json({
      error: "Quest not found",
    });
  }

  res.json(selectedQuest);
});

app.post("/api/quests/complete", (req, res) => {
  const questId = Number(req.body.questId);
  const characterId = Number(req.body.characterId);

  const selectedCharacter = gameDatabase.characters.find(
    (character) => character.id === characterId,
  );
  const selectedQuest = gameDatabase.quests.find(
    (quest) => quest.id === questId,
  );
  if (!selectedCharacter) {
    return res.status(404).json({
      error: "Character not found.",
    });
  }
  if (!selectedQuest) {
    return res.status(404).json({
      error: "Quest not found.",
    });
  }
  if (selectedQuest.completed) {
    return res.status(400).json({
      error: "This quest has already been completed.",
    });
  }
  const rewardItem = gameDatabase.items.find(
    (item) => item.id === selectedQuest.rewardItemId,
  );

  if (selectedCharacter.level < selectedQuest.requiredLevel) {
    return res.status(400).json({
      error: "The character level is too low for this quest.",
    });
  }
  if (selectedQuest.rewardItemId && !rewardItem) {
    return res.status(404).json({
      error: "Item not found.",
    });
  }
  selectedCharacter.gold += selectedQuest.rewardGold;
  selectedCharacter.xp += selectedQuest.rewardXp;

  if (rewardItem) {
    const existingInventoryEntry = gameDatabase.inventory.find(
      (inventoryEntry) =>
        inventoryEntry.characterId === characterId &&
        inventoryEntry.itemId === rewardItem.id,
    );

    if (existingInventoryEntry) {
      existingInventoryEntry.quantity += 1;
    } else {
      const newInventoryId =
        gameDatabase.inventory.length > 0
          ? Math.max(
              ...gameDatabase.inventory.map(
                (inventoryEntry) => inventoryEntry.id,
              ),
            ) + 1
          : 1;

      gameDatabase.inventory.push({
        id: newInventoryId,
        characterId: characterId,
        itemId: rewardItem.id,
        quantity: 1,
      });
    }
  }
  selectedQuest.completed = true;

  res.json({
    message: `${selectedCharacter.name} completed ${selectedQuest.name}.`,
    character: selectedCharacter,
    quest: selectedQuest,
    rewardItem: rewardItem || null,
  });
});

// ==========================
// Events
// ==========================

app.get("/api/events", (req, res) => {
  res.json(gameDatabase.events);
});

app.get("/api/events/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * gameDatabase.events.length);
  const randomEvent = gameDatabase.events[randomIndex];
  res.json(randomEvent);
});
// Apply event to selected character
app.post("/api/events/apply", (req, res) => {
  const characterId = Number(req.body.characterId);
  const eventId = Number(req.body.eventId);

  const character = gameDatabase.characters.find(
    (character) => character.id === characterId,
  );
  const event = gameDatabase.events.find((event) => event.id === eventId);
  if (!character) {
    return res.status(404).json({
      error: "Character not found.",
    });
  }
  if (!event) {
    return res.status(404).json({
      error: "Event not found.",
    });
  }
  character.hp = Math.max(0, character.hp + event.effect.hp);
  character.mana = Math.max(0, character.mana + event.effect.mana);
  character.gold = Math.max(0, character.gold + event.effect.gold);
  res.json({
    message: `${event.title} affected ${character.name}!`,
    character,
    event,
  });
});

// ==========================
// Items
// ==========================

app.get("/api/items", (req, res) => {
  res.json(gameDatabase.items);
});

app.get("/api/items/:id", (req, res) => {
  const itemId = Number(req.params.id);

  const selectedItem = gameDatabase.items.find((item) => item.id === itemId);

  if (!selectedItem) {
    return res.status(404).json({
      error: "Item not found",
    });
  }

  res.json(selectedItem);
});

// ==========================
// Shop
// ==========================

app.get("/api/shop", (req, res) => {
  res.json(gameDatabase.shop);
});

app.post("/api/shop/buy", (req, res) => {
  const characterId = Number(req.body.characterId);
  const shopId = Number(req.body.shopId);

  const selectedCharacter = gameDatabase.characters.find(
    (character) => character.id === characterId,
  );

  const selectedShopEntry = gameDatabase.shop.find(
    (shopEntry) => shopEntry.id === shopId,
  );

  // 1. Character validation
  if (!selectedCharacter) {
    return res.status(404).json({
      error: "Character not found",
    });
  }

  // 2. Shop entry validation
  if (!selectedShopEntry) {
    return res.status(404).json({
      error: "Shop item not found",
    });
  }

  // 3. Stock validation
  if (selectedShopEntry.stock <= 0) {
    return res.status(400).json({
      error: "This item is out of stock.",
    });
  }

  // 4. Gold validation
  if (selectedCharacter.gold < selectedShopEntry.price) {
    return res.status(400).json({
      error: "The character does not have enough gold.",
    });
  }

  // 5. Purchased item validation
  const purchasedItem = gameDatabase.items.find(
    (item) => item.id === selectedShopEntry.itemId,
  );

  if (!purchasedItem) {
    return res.status(404).json({
      error: "Purchased item not found",
    });
  }

  // 6. Modify gold and stock
  selectedCharacter.gold -= selectedShopEntry.price;
  selectedShopEntry.stock -= 1;

  // 7. Update inventory
  const existingInventoryEntry = gameDatabase.inventory.find(
    (inventoryEntry) =>
      inventoryEntry.characterId === characterId &&
      inventoryEntry.itemId === selectedShopEntry.itemId,
  );

  if (existingInventoryEntry) {
    existingInventoryEntry.quantity += 1;
  } else {
    const newInventoryId =
      gameDatabase.inventory.length > 0
        ? Math.max(
            ...gameDatabase.inventory.map(
              (inventoryEntry) => inventoryEntry.id,
            ),
          ) + 1
        : 1;

    gameDatabase.inventory.push({
      id: newInventoryId,
      characterId: characterId,
      itemId: selectedShopEntry.itemId,
      quantity: 1,
    });
  }

  // 8. Send response
  res.json({
    message: `${selectedCharacter.name} purchased ${purchasedItem.name}`,
    character: selectedCharacter,
    shopEntry: selectedShopEntry,
  });
});

// ==========================
// Combat rewards
// ==========================

app.post("/api/combat/reward", (req, res) => {
  const characterId = Number(req.body.characterId);
  const dungeonId = Number(req.body.dungeonId);
  const selectedCharacter = gameDatabase.characters.find(
    (character) => character.id === characterId,
  );
  const selectedDungeon = gameDatabase.dungeons.find(
    (dungeon) => dungeon.id === dungeonId,
  );
  if (!selectedCharacter) {
    return res.status(404).json({
      error: "Character not found.",
    });
  }
  if (!selectedDungeon) {
    return res.status(404).json({
      error: "Dungeon not found.",
    });
  }
  selectedCharacter.gold += selectedDungeon.rewardGold;
  selectedCharacter.xp += selectedDungeon.rewardXp;
  res.json({
    message: `${selectedCharacter.name} received rewards from ${selectedDungeon.name}.`,
    character: selectedCharacter,
    dungeon: selectedDungeon,
    rewardGold: selectedDungeon.rewardGold,
    rewardXp: selectedDungeon.rewardXp,
  });
});

// ==========================
// Reset Server
// ==========================

app.post("/api/reset", (req, res) => {
  for (const key of Object.keys(originalGameDatabase)) {
    gameDatabase[key] = structuredClone(originalGameDatabase[key]);
  }

  for (const quest of gameDatabase.quests) {
    quest.completed = false;
  }

  res.json({
    message: "Game state reset successfully.",
  });
});

// ==========================
// Start server
// ==========================

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
