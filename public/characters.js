const charactersContainer = document.querySelector("#characters");

const characterModal = document.querySelector("#character-modal");
const characterDetailsContainer = document.querySelector("#character-details");
const closeCharacterModalButton = document.querySelector(
  "#close-character-modal",
);
let openCharacterId = null;
// ==========================
// Load all characters
// ==========================

async function loadCharacters() {
  try {
    const response = await fetch("/api/characters");

    if (!response.ok) {
      throw new Error("Could not load characters.");
    }

    const characters = await response.json();

    renderCharacters(characters);
  } catch (error) {
    showError(error.message);
  }
}

// ==========================
// Load one character
// ==========================

async function loadCharacterDetails(characterId) {
  try {
    const response = await fetch(`/api/characters/${characterId}`);

    if (!response.ok) {
      throw new Error("Could not load character details.");
    }

    const character = await response.json();
    const inventory = await loadCharacterInventory(characterId);
    openCharacterId = characterId;
    renderCharacterDetails(character, inventory);
    openCharacterModal();
  } catch (error) {
    showError(error.message);
  }
}

// ==========================
// Render character cards
// ==========================

function renderCharacters(characters) {
  charactersContainer.innerHTML = characters
    .map((character) => createCharacterCard(character))
    .join("");

  addCharacterDetailsButtonEvents();
}

// ==========================
// Create one character card
// ==========================

function createCharacterCard(character) {
  return `
    <article class="card character-card">
      <h3>${character.name}</h3>

      <p>Class: ${character.class}</p>
      <p>Level: ${character.level}</p>
      <p>HP: ${character.hp}</p>
      <p>Mana: ${character.mana}</p>
      <p>Gold: ${character.gold}</p>

      <button
        type="button"
        class="details-button"
        data-character-id="${character.id}"
      >
        Details
      </button>
    </article>
  `;
}

// ==========================
// Render modal
// ==========================

function renderCharacterDetails(character, inventory) {
  characterDetailsContainer.innerHTML = `
    <h2>${character.name}</h2>

    <p>Class: ${character.class}</p>
    <p>Level: ${character.level}</p>
    <p>HP: ${character.hp}</p>
    <p>Mana: ${character.mana}</p>
    <p>Attack: ${character.attack}</p>
    <p>Defense: ${character.defense}</p>
    <p>Gold: ${character.gold}</p>

    <h3>Inventory</h3>

    <div class="inventory-list">
      ${renderCharacterInventory(inventory)}
    </div>
  `;
}

// ==========================
// Button events
// ==========================

function addCharacterDetailsButtonEvents() {
  const detailsButtons = document.querySelectorAll(".details-button");

  for (const button of detailsButtons) {
    button.addEventListener("click", () => {
      const characterId = button.dataset.characterId;

      loadCharacterDetails(characterId);
    });
  }
}

// ==========================
// Modal
// ==========================

function openCharacterModal() {
  characterModal.classList.remove("hidden");
}

function closeCharacterModal() {
  characterModal.classList.add("hidden");
  openCharacterId = null;
}

closeCharacterModalButton.addEventListener("click", closeCharacterModal);

characterModal.addEventListener("click", (event) => {
  if (event.target === characterModal) {
    closeCharacterModal();
  }
});
