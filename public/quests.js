const questsContainer = document.querySelector("#quests");

const questModal = document.querySelector("#quest-modal");
const questDetailsContainer = document.querySelector("#quest-details");
const closeQuestModalButton = document.querySelector("#close-quest-modal");

const questCharacterSelect = document.querySelector("#quest-character-select");

const questMessage = document.querySelector("#quest-message");

// ==========================
// Load all quests
// ==========================

async function loadQuests() {
  try {
    const [quests, dungeons] = await Promise.all([getQuests(), getDungeons()]);

    const questsWithLocations = quests.map((quest) => {
      const selectedDungeon = dungeons.find(
        (dungeon) => dungeon.id === quest.dungeonId,
      );

      return {
        ...quest,
        locationName: selectedDungeon?.name ?? "Unknown location",
      };
    });

    renderQuests(questsWithLocations);
  } catch (error) {
    showError(error.message);
  }
}

// ==========================
// Load one quest
// ==========================

async function loadQuestDetails(questId) {
  try {
    const [quest, dungeons] = await Promise.all([
      getQuestById(questId),
      getDungeons(),
    ]);

    const selectedDungeon = dungeons.find(
      (dungeon) => dungeon.id === quest.dungeonId,
    );

    const questWithLocation = {
      ...quest,
      locationName: selectedDungeon?.name ?? "Unknown location",
    };

    renderQuestDetails(questWithLocation);
    openQuestModal();
  } catch (error) {
    showError(error.message);
  }
}

// ==========================
// Load characters for quests
// ==========================

async function loadQuestCharacters() {
  try {
    const characters = await getCharacters();

    renderQuestCharacterOptions(characters);
  } catch (error) {
    showQuestMessage(error.message, true);
  }
}

// ==========================
// Render character selector
// ==========================

function renderQuestCharacterOptions(characters) {
  questCharacterSelect.innerHTML = `
    <option value="">Select a character</option>

    ${characters
      .map(
        (character) => `
          <option value="${character.id}">
            ${character.name} - Level ${character.level}
          </option>
        `,
      )
      .join("")}
  `;
}

// ==========================
// Render quest cards
// ==========================

function renderQuests(quests) {
  questsContainer.innerHTML = quests
    .map((quest) => createQuestCard(quest))
    .join("");

  addQuestDetailsButtonEvents();
  addCompleteQuestButtonEvents();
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
            <p class="quest-location">
        Location: <strong>${quest.locationName}</strong>
      </p>
      <p>Required level: ${quest.requiredLevel}</p>
      <p>Gold reward: ${quest.rewardGold}</p>
      <p>XP reward: ${quest.rewardXp}</p>
      <p>Status: ${quest.completed ? "Completed" : "Active"}</p>

      <button
        type="button"
        class="quest-details-button"
        data-quest-id="${quest.id}"
      >
        Details
      </button>

      <button
        type="button"
        class="complete-quest-button"
        data-quest-id="${quest.id}"
        ${quest.completed ? "disabled" : ""}
      >
        ${quest.completed ? "Completed" : "Complete Quest"}
      </button>
    </article>
  `;
}

// ==========================
// Render quest details
// ==========================

function renderQuestDetails(quest) {
  questDetailsContainer.innerHTML = `
    <h2>${quest.name}</h2>

    <p>${quest.description}</p>

    <p>Required level: ${quest.requiredLevel}</p>
    <p>Location: <strong>${quest.locationName}</strong></p>
    <p>Reward item ID: ${quest.rewardItemId}</p>
    <p>Gold reward: ${quest.rewardGold}</p>
    <p>XP reward: ${quest.rewardXp}</p>
    <p>Status: ${quest.completed ? "Completed" : "Active"}</p>
  `;
}

// ==========================
// Quest details button events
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
// Complete quest button events
// ==========================

function addCompleteQuestButtonEvents() {
  const completeQuestButtons = document.querySelectorAll(
    ".complete-quest-button",
  );

  for (const button of completeQuestButtons) {
    button.addEventListener("click", () => {
      const characterId = questCharacterSelect.value;
      const questId = button.dataset.questId;

      if (!characterId) {
        showQuestMessage("Please select a character first.", true);

        return;
      }

      completeSelectedQuest(characterId, questId);
    });
  }
}

// ==========================
// Complete selected quest
// ==========================

async function completeSelectedQuest(characterId, questId) {
  try {
    const result = await completeQuestApi(characterId, questId);

    showQuestMessage(result.message, false);

    await loadCharacters();
    await loadQuests();
    await loadQuestCharacters();
    await loadDashBoard();
  } catch (error) {
    showQuestMessage(error.message, true);
  }
}

// ==========================
// Quest message
// ==========================

function showQuestMessage(message, isError) {
  questMessage.textContent = message;

  if (isError) {
    questMessage.classList.add("quest-error");
    questMessage.classList.remove("quest-success");
  } else {
    questMessage.classList.add("quest-success");
    questMessage.classList.remove("quest-error");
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
