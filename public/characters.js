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
    const characters = await getCharacters();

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
    const character = await getCharacterById(characterId);
    const inventory = await getCharacterInventory(characterId);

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
  const currentHp = character.hp;
  const maxHp = character.hp;
  const currentMp = character.mana;
  const maxMp = character.mana;
  const currentXp = character.xp;
  const maxXp = character.xp;
  return `
    <article class="card character-card">
      <h3>${character.name}</h3>

      <p>Class: ${character.class}</p>
      <p>Level: ${character.level}</p>
      <p>HP: ${currentHp}</p>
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

function getEquipment(character) {
  const defaultEquipment = {
    weapon: null,
    helmet: null,
    armor: null,
    boots: null,
    accessory1: null,
    accessory2: null,
  };

  return {
    ...defaultEquipment,
    ...character.equipment,
  };
}

function renderEquipmentSlots(equipment = {}, inventory = []) {
  const slots = [
    "weapon",
    "helmet",
    "armor",
    "boots",
    "accessory1",
    "accessory2",
  ];

  return `
    <div class="equipment-grid">
      ${slots
        .map((slot) => {
          const equippedItemId = equipment[slot];
          const item = inventory.find((item) => item.id === equippedItemId);

          return `
            <article class="equipment-slot">
              <h4>${slot}</h4>
              <p>${item ? item.name : "Empty slot"}</p>
            </article>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderCharacterDetails(character, inventory) {
  const currentHp = character.hp;
  const maxHp = character.hp;
  const currentMp = character.mana;
  const maxMp = character.mana;
  const currentXp = character.xp;
  const maxXp = character.xp;
  const equipment = getEquipment(character);

  characterDetailsContainer.innerHTML = `
    <h2>${character.name}</h2>

    <p>Class: ${character.class}</p>
    <p>Level: ${character.level}</p>
    <p>Xp: ${character.xp}</p>
    <progress id="xp-bar" value=${currentXp} max=${maxXp}></progress>

    <h3>Basic Stats</h3>
    <p>HP: ${currentHp}</p>
    <progress id="health-bar" value=${currentHp} max=${maxHp}></progress>
    <p>Mana: ${character.mana}</p>
    <progress id="mana-bar" value=${currentMp} max=${maxMp}></progress>

    <h3>Combat Stats</h3>
    <p>Attack: ${character.attack}</p>
    <p>Defense: ${character.defense}</p>

    <h3>Equipment</h3>
    ${renderEquipmentSlots(equipment, inventory)}

    <h3>Inventory</h3>
    <p>Gold: ${character.gold}</p>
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
