const questsContainer = document.querySelector("#quests");

const questModal = document.querySelector("#quest-modal");
const questDetailsContainer = document.querySelector("#quest-details");
const closeQuestModalButton = document.querySelector("#close-quest-modal");

// ==========================
// Load all quests
// ==========================

async function loadQuests() {
  try {
    const response = await fetch("/api/quests");

    if (!response.ok) {
      throw new Error("Could not load quests.");
    }

    const quests = await response.json();

    renderQuests(quests);
  } catch (error) {
    showError(error.message);
  }
}

// ==========================
// Load one quest
// ==========================

async function loadQuestDetails(questId) {
  try {
    const response = await fetch(`/api/quests/${questId}`);

    if (!response.ok) {
      throw new Error("Could not load quest details.");
    }

    const quest = await response.json();

    renderQuestDetails(quest);
    openQuestModal();
  } catch (error) {
    showError(error.message);
  }
}

// ==========================
// Render quest cards
// ==========================

function renderQuests(quests) {
  questsContainer.innerHTML = quests
    .map((quest) => createQuestCard(quest))
    .join("");

  addQuestDetailsButtonEvents();
}

// ==========================
// Create one quest card
// ==========================

function createQuestCard(quest) {
  return `
    <article class="card quest-card">
      <h3>${quest.name}</h3>

      <p class="quest-description">
        ${quest.description}
      </p>

      <p>Required level: ${quest.requiredLevel}</p>
      <p>Gold reward: ${quest.rewardGold}</p>
      <p>XP reward: ${quest.rewardXp}</p>
      <p>Completed: ${quest.completed ? "Yes" : "No"}</p>

      <button
        type="button"
        class="quest-details-button"
        data-quest-id="${quest.id}"
      >
        Details
      </button>
    </article>
  `;
}

// ==========================
// Render quest modal
// ==========================

function renderQuestDetails(quest) {
  questDetailsContainer.innerHTML = `
    <h2>${quest.name}</h2>

    <p>${quest.description}</p>

    <p>Required level: ${quest.requiredLevel}</p>
    <p>Dungeon ID: ${quest.dungeonId}</p>
    <p>Reward item ID: ${quest.rewardItemId}</p>
    <p>Gold reward: ${quest.rewardGold}</p>
    <p>XP reward: ${quest.rewardXp}</p>
    <p>Status: ${quest.completed ? "Completed" : "Active"}</p>
  `;
}

// ==========================
// Button events
// ==========================

function addQuestDetailsButtonEvents() {
  const questDetailsButtons = document.querySelectorAll(
    ".quest-details-button",
  );

  for (const button of questDetailsButtons) {
    button.addEventListener("click", () => {
      const questId = button.dataset.questId;

      loadQuestDetails(questId);
    });
  }
}

// ==========================
// Modal
// ==========================

function openQuestModal() {
  questModal.classList.remove("hidden");
}

function closeQuestModal() {
  questModal.classList.add("hidden");
}

closeQuestModalButton.addEventListener("click", closeQuestModal);

questModal.addEventListener("click", (event) => {
  if (event.target === questModal) {
    closeQuestModal();
  }
});
