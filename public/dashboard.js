const dashBoardContainer = document.querySelector("#dashboard");

// ==========================
// Load dashboard
// ==========================

async function loadDashBoard() {
  try {
    const characters = await getCharacters();
    const dungeons = await getDungeons();
    const quests = await getQuests();
    const shop = await getShop();

    const dashBoardData = calculateDashBoardData(
      characters,
      dungeons,
      quests,
      shop,
    );

    renderDashBoard(dashBoardData);
  } catch (error) {
    showError(error.message);
  }
}

// ==========================
// Calculate dashboard data
// ==========================

function calculateDashBoardData(characters, dungeons, quests, shop) {
  const characterCount = characters.length;

  const totalGold = characters.reduce(
    (sum, character) => sum + character.gold,
    0,
  );

  const totalLevels = characters.reduce(
    (sum, character) => sum + character.level,
    0,
  );

  const averageLevel =
    characterCount > 0 ? (totalLevels / characterCount).toFixed(1) : 0;

  const completedQuests = quests.filter((quest) => quest.completed).length;

  const activeQuests = quests.filter((quest) => !quest.completed).length;

  const totalShopStock = shop.reduce(
    (sum, shopEntry) => sum + shopEntry.stock,
    0,
  );

  return {
    characterCount,
    totalGold,
    averageLevel,
    completedQuests,
    activeQuests,
    totalShopStock,
    characters,
    dungeons,
    quests,
  };
}

// ==========================
// Render character previews
// ==========================

function renderDashboardCharacters(characters) {
  if (characters.length === 0) {
    return `
      <p class="dashboard-empty-message">
        No characters available.
      </p>
    `;
  }

  return characters
    .slice(0, 4)
    .map((character) => {
      const maximumHp = character.maxHp || character.hp || 1;

      const maximumMana = character.maxMana || character.mana || 1;

      const hpPercentage = Math.round((character.hp / maximumHp) * 100);

      const manaPercentage = Math.round((character.mana / maximumMana) * 100);

      return `
        <article class="dashboard-character-preview">
          <div class="dashboard-preview-icon">
            🧙
          </div>

          <div class="dashboard-character-main">
            <div class="dashboard-preview-title">
              <div>
                <strong>${character.name}</strong>
                <span>${character.class}</span>
              </div>

              <span>Level ${character.level}</span>
            </div>

            <div class="dashboard-mini-stat">
              <div class="dashboard-mini-bar hp-mini-bar">
                <div style="width: ${hpPercentage}%"></div>
              </div>

              <span>
                ${character.hp} / ${maximumHp}
              </span>
            </div>

            <div class="dashboard-mini-stat">
              <div class="dashboard-mini-bar mana-mini-bar">
                <div style="width: ${manaPercentage}%"></div>
              </div>

              <span>
                ${character.mana} / ${maximumMana}
              </span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// ==========================
// Render dungeon previews
// ==========================

function renderDashboardDungeons(dungeons) {
  if (dungeons.length === 0) {
    return `
      <p class="dashboard-empty-message">
        No dungeons available.
      </p>
    `;
  }

  return dungeons
    .slice(0, 3)
    .map((dungeon) => {
      const requiredLevel = dungeon.requiredLevel || dungeon.minimumLevel || 1;

      const dungeonImage =
        dungeon.image || "/images/dungeons/default-dungeon.jpg";

      return `
        <article class="dashboard-dungeon-preview">
          <img
            src="${dungeonImage}"
            alt="${dungeon.name}"
            class="dashboard-dungeon-image"
          />

          <div class="dashboard-dungeon-main">
            <strong>${dungeon.name}</strong>

            <span class="dashboard-difficulty">
              ${dungeon.difficulty}
            </span>
          </div>

          <span class="dashboard-required-level">
            Level ${requiredLevel}+
          </span>
        </article>
      `;
    })
    .join("");
}

// ==========================
// Render quest previews
// ==========================

function renderDashboardQuests(quests) {
  const activeQuests = quests.filter((quest) => !quest.completed);

  if (activeQuests.length === 0) {
    return `
      <p class="dashboard-empty-message">
        No active quests.
      </p>
    `;
  }

  return activeQuests
    .slice(0, 3)
    .map(
      (quest) => `
        <article class="dashboard-quest-preview">
          <div class="dashboard-preview-icon">
            📜
          </div>

          <div class="dashboard-quest-content">
            <strong>${quest.name}</strong>

            <p>${quest.description}</p>

            <div class="dashboard-preview-rewards">
              <span>💰 ${quest.rewardGold}</span>
              <span>XP ${quest.rewardXp}</span>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

// ==========================
// Render dashboard
// ==========================

function renderDashBoard(dashBoardData) {
  dashBoardContainer.innerHTML = `
    <header class="dashboard-hero">
      <div class="dashboard-hero-content">
        <p class="dashboard-hero-label">
          World Overview
        </p>

        <h1>Welcome back, Commander</h1>

        <p class="dashboard-hero-description">
          Your heroes await new adventures.
          Dangerous dungeons, forgotten ruins and legendary
          treasures lie ahead.
        </p>
      </div>
    </header>

    <div class="dashboard-top-stats">
      <article class="dashboard-top-stat">
        <span>🪙 Gold</span>
        <strong>${dashBoardData.totalGold}</strong>
      </article>

      <article class="dashboard-top-stat">
        <span>⭐ Average Level</span>
        <strong>${dashBoardData.averageLevel}</strong>
      </article>

      <article class="dashboard-top-stat">
        <span>🧙 Heroes</span>
        <strong>${dashBoardData.characterCount}</strong>
      </article>

      <article class="dashboard-top-stat">
        <span>📜 Active Quests</span>
        <strong>${dashBoardData.activeQuests}</strong>
      </article>
    </div>

    <div class="dashboard-overview-grid">
      <article class="dashboard-overview-panel">
        <div class="dashboard-overview-header">
          <div>
            <span>🧙</span>
            <h3>Your Adventurers</h3>
          </div>
        </div>

        <div class="dashboard-preview-list">
          ${renderDashboardCharacters(dashBoardData.characters)}
        </div>

        <button
          type="button"
          class="dashboard-panel-button dashboard-navigation-button"
          data-dashboard-section="characters-section"
        >
          View all characters
        </button>
      </article>

      <article class="dashboard-overview-panel">
        <div class="dashboard-overview-header">
          <div>
            <span>🏰</span>
            <h3>Available Dungeons</h3>
          </div>
        </div>

        <div class="dashboard-preview-list">
          ${renderDashboardDungeons(dashBoardData.dungeons)}
        </div>

        <button
          type="button"
          class="dashboard-panel-button dashboard-navigation-button"
          data-dashboard-section="dungeons-section"
        >
          View all dungeons
        </button>
      </article>

      <article class="dashboard-overview-panel">
        <div class="dashboard-overview-header">
          <div>
            <span>📜</span>
            <h3>Active Quests</h3>
          </div>
        </div>

        <div class="dashboard-preview-list">
          ${renderDashboardQuests(dashBoardData.quests)}
        </div>

        <button
          type="button"
          class="dashboard-panel-button dashboard-navigation-button"
          data-dashboard-section="quests-section"
        >
          View all quests
        </button>
      </article>
    </div>
  `;

  addDashboardNavigationEvents();
}

// ==========================
// Dashboard navigation
// ==========================

function addDashboardNavigationEvents() {
  const dashboardNavigationButtons = document.querySelectorAll(
    ".dashboard-navigation-button",
  );

  for (const button of dashboardNavigationButtons) {
    button.addEventListener("click", () => {
      const sectionId = button.dataset.dashboardSection;

      if (!sectionId) {
        return;
      }

      showSection(sectionId);

      const navigationButton = document.querySelector(
        `.navigation-button[data-section="${sectionId}"]`,
      );

      if (navigationButton) {
        updateNavigationButtons(navigationButton);
      }
    });
  }
}
