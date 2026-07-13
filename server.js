const express = require("express");
const gameDatabase = require("./data.json");
//const path = require("path");

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.static("public"));

app.get("/api/characters", (req, res) => {
  res.json(gameDatabase.characters);
});

app.get("/api/characters/:id", (req, res) => {
  const characterID = Number(req.params.id);

  const selectedCharacter = gameDatabase.characters.find(
    (character) => character.id === characterID,
  );

  if (!selectedCharacter) {
    return res.status(404).json({
      error: "Character not found",
    });
  }
  res.json(selectedCharacter);
});

app.get("/api/dungeons", (req, res) => {
  res.json(gameDatabase.dungeons);
});

app.get("/api/enemies", (req, res) => {
  res.json(gameDatabase.enemies);
});

app.get("/api/quests", (req, res) => {
  res.json(gameDatabase.quests);
});

app.get("/api/events", (req, res) => {
  res.json(gameDatabase.events);
});

app.get("/api/shop", (req, res) => {
  res.json(gameDatabase.shop);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
