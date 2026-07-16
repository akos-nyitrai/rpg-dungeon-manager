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
    const enemies = await getEnemies();
    const dungeonEnemies = filterDungeonEnemies(dungeon, enemies);
    renderDungeonDetails(dungeon, dungeonEnemies);
    openDungeonModal();
  } catch (error) {
    showError(error.message);
  }
}
// ==========================
// Get dungeon enemies
// ==========================

function filterDungeonEnemies(dungeon, enemies) {
  return enemies.filter((enemy) => enemy.dungeonId === dungeon.id);
}
// ==========================
// Render dungeon enemies
// ==========================

function renderDungeonEnemies(enemies) {
  if (enemies.length === 0) {
    return `
      <p>No enemies found for this dungeon.</p>
    `;
  }
  return enemies.map((enemy) => createEnemyPreview(enemy)).join("");
}
// ==========================
// Create enemy preview
// ==========================

function createEnemyPreview(enemy) {
  return `
    <article class="enemy-preview">
      <h4>${enemy.name}</h4>

      <p>HP: ${enemy.hp}</p>
      <p>Attack: ${enemy.attack}</p>

      ${enemy.defense !== undefined ? `<p>Defense: ${enemy.defense}</p>` : ""}
    </article>
  `;
}
// ==========================
// Difficulty class
// ==========================

function getDifficultyClass(difficulty) {
  return `difficulty-${difficulty.toLowerCase()}`;
}
// ==========================
// Render dungeon cards
// ==========================

function renderDungeons(dungeons) {
  dungeonsContainer.innerHTML = dungeons
    .map((dungeon) => createDungeonCard(dungeon))
    .join("");

  addDungeonDetailsButtonEvents();
  addEnterDungeonButtonEvents();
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
      <button
       type="button"
      class="enter-dungeon-button"
      data-dungeon-id="${dungeon.id}"
      >
      Enter Dungeon
      </button>
      </article>
    `;
}

// ==========================
// Render dungeon modal
// ==========================

function renderDungeonDetails(dungeon, dungeonEnemies) {
  dungeonDetailsContainer.innerHTML = `
    <div class="dungeon-details-layout">
  <header class="dungeon-details-header">
    <div>
      <p class="dungeon-difficulty ${getDifficultyClass(dungeon.difficulty)}">
        ${dungeon.difficulty}
      </p>
      <h2>${dungeon.name}</h2>
    </div>
    <span>
      Level ${dungeon.requiredLevel}+
    </span>
  </header>
  <img
  class="dungeon-detail-image"
  src="${dungeon.image}"
  alt="${dungeon.name}"
/>
  <section class="dungeon-lore">
  <h3>Dungeon Lore</h3>
  <p>${dungeon.description}</p>
</section>
    <section class="dungeon-rewards">
  <h3>Rewards</h3>
  <div class="reward-list">
    <div class="reward-item">
      <span>Gold</span>
      <strong>${dungeon.rewardGold}</strong>
    </div>
    <div class="reward-item">
      <span>XP</span>
      <strong>${dungeon.rewardXp}</strong>
    </div>
  </div>
</section>
 <section class="dungeon-enemies">
  <h3>Enemies (${dungeonEnemies.length})</h3>
  <div class="enemy-preview-list">
    ${renderDungeonEnemies(dungeonEnemies)}
  </div>
</section>
<button
  type="button"
  class="start-dungeon-placeholder"
  disabled
>
  Combat coming soon
</button>
    </div>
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
      addEnterDungeonButtonEvents();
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
