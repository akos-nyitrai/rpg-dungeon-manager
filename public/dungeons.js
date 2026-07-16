const dungeonsContainer = document.querySelector("#dungeons");

const dungeonModal = document.querySelector("#dungeon-modal");
const dungeonDetailsContainer = document.querySelector("#dungeon-details");
const closeDungeonModalButton = document.querySelector("#close-dungeon-modal");

// ==========================
// Load all dungeons
// ==========================

async function loadDungeons() {
  try {
    const dungeons = await getDungeons();

    renderDungeons(dungeons);
  } catch (error) {
    showError(error.message);
  }
}

// ==========================
// Load one dungeon
// ==========================

async function loadDungeonDetails(dungeonId) {
  try {
    const dungeon = await getDungeonById(dungeonId);

    renderDungeonDetails(dungeon);
    openDungeonModal();
  } catch (error) {
    showError(error.message);
  }
}

// ==========================
// Render dungeon cards
// ==========================

function renderDungeons(dungeons) {
  dungeonsContainer.innerHTML = dungeons
    .map((dungeon) => createDungeonCard(dungeon))
    .join("");

  addDungeonDetailsButtonEvents();
}

// ==========================
// Create one dungeon card
// ==========================

function createDungeonCard(dungeon) {
  return `
    <article class="card dungeon-card">
      <h3>${dungeon.name}</h3>

      <p>Difficulty: ${dungeon.difficulty}</p>
      <p>Required level: ${dungeon.requiredLevel}</p>

      <p>Rewards:</p>

      <ul>
        <li>${dungeon.rewardGold} gold</li>
        <li>${dungeon.rewardXp} XP</li>
      </ul>

      <button
        type="button"
        class="dungeon-details-button"
        data-dungeon-id="${dungeon.id}"
      >
        Details
      </button>
    </article>
  `;
}

// ==========================
// Render dungeon modal
// ==========================

function renderDungeonDetails(dungeon) {
  dungeonDetailsContainer.innerHTML = `
    <h2>${dungeon.name}</h2>

    <p>Difficulty: ${dungeon.difficulty}</p>
    <p>Required level: ${dungeon.requiredLevel}</p>

    <p>Rewards:</p>

    <ul>
      <li>${dungeon.rewardGold} gold</li>
      <li>${dungeon.rewardXp} XP</li>
    </ul>
    <p><strong>Enemies:</strong> ${dungeon.enemyCount}</p>
  `;
}

// ==========================
// Button events
// ==========================

function addDungeonDetailsButtonEvents() {
  const dungeonDetailsButtons = document.querySelectorAll(
    ".dungeon-details-button",
  );

  for (const button of dungeonDetailsButtons) {
    button.addEventListener("click", () => {
      const dungeonId = button.dataset.dungeonId;

      loadDungeonDetails(dungeonId);
    });
  }
}

// ==========================
// Modal
// ==========================

function openDungeonModal() {
  dungeonModal.classList.remove("hidden");
}

function closeDungeonModal() {
  dungeonModal.classList.add("hidden");
}

closeDungeonModalButton.addEventListener("click", closeDungeonModal);

dungeonModal.addEventListener("click", (event) => {
  if (event.target === dungeonModal) {
    closeDungeonModal();
  }
});
