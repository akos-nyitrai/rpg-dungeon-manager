const dashBoardContainer = document.querySelector("#dashboard");

// ==========================
// Load dashboard
// ==========================

async function loadDashBoard() {
  try {
    const characters = await getCharacters();
    const quests = await getQuests();
    const shop = await getShop();

    const dashBoardData = calculateDashBoardData(characters, quests, shop);

    renderDashBoard(dashBoardData);
  } catch (error) {
    showError(error.message);
  }
}

// ==========================
// Calculate dashboard data
// ==========================

function calculateDashBoardData(characters, quests, shop) {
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

  const featuredCharacter =
    characters.length > 0
      ? characters.reduce((strongestCharacter, currentCharacter) => {
          if (currentCharacter.level > strongestCharacter.level) {
            return currentCharacter;
          }

          return strongestCharacter;
        })
      : null;

  return {
    characterCount,
    totalGold,
    averageLevel,
    completedQuests,
    activeQuests,
    totalShopStock,
    featuredCharacter,
  };
}

// ==========================
// Calculate quest progress
// ==========================

function calculateQuestProgress(dashBoardData) {
  const totalQuests =
    dashBoardData.completedQuests + dashBoardData.activeQuests;

  if (totalQuests === 0) {
    return 0;
  }

  return Math.round((dashBoardData.completedQuests / totalQuests) * 100);
}

// ==========================
// Render dashboard
// ==========================

function renderDashBoard(dashBoardData) {
  const questProgress = calculateQuestProgress(dashBoardData);
  const featuredCharacter = dashBoardData.featuredCharacter;

  dashBoardContainer.innerHTML = `
    <div class="dashboard-grid">
      <article class="dashboard-card">
        <div class="dashboard-card-icon">🧙</div>

        <div class="dashboard-card-content">
          <p class="dashboard-card-label">Heroes</p>
          <h3>${dashBoardData.characterCount}</h3>
          <span>Total characters</span>
        </div>
      </article>

      <article class="dashboard-card">
        <div class="dashboard-card-icon">💰</div>

        <div class="dashboard-card-content">
          <p class="dashboard-card-label">Treasury</p>
          <h3>${dashBoardData.totalGold}</h3>
          <span>Total character gold</span>
        </div>
      </article>

      <article class="dashboard-card">
        <div class="dashboard-card-icon">⭐</div>

        <div class="dashboard-card-content">
          <p class="dashboard-card-label">Power Level</p>
          <h3>${dashBoardData.averageLevel}</h3>
          <span>Average hero level</span>
        </div>
      </article>

      <article class="dashboard-card">
        <div class="dashboard-card-icon">📜</div>

        <div class="dashboard-card-content">
          <p class="dashboard-card-label">Active Quests</p>
          <h3>${dashBoardData.activeQuests}</h3>
          <span>Adventures awaiting completion</span>
        </div>
      </article>

      <article class="dashboard-card">
        <div class="dashboard-card-icon">🏆</div>

        <div class="dashboard-card-content">
          <p class="dashboard-card-label">Completed Quests</p>
          <h3>${dashBoardData.completedQuests}</h3>
          <span>Victories achieved</span>
        </div>
      </article>

      <article class="dashboard-card">
        <div class="dashboard-card-icon">🎒</div>

        <div class="dashboard-card-content">
          <p class="dashboard-card-label">Shop Stock</p>
          <h3>${dashBoardData.totalShopStock}</h3>
          <span>Items currently available</span>
        </div>
      </article>
    </div>

    <div class="dashboard-panels">
      <article class="dashboard-panel">
        <div class="dashboard-panel-header">
          <div>
            <p class="dashboard-card-label">World Progress</p>
            <h3>Quest Completion</h3>
          </div>

          <span>
            ${dashBoardData.completedQuests} /
            ${dashBoardData.completedQuests + dashBoardData.activeQuests}
          </span>
        </div>

        <div class="dashboard-progress">
          <div
            class="dashboard-progress-value"
            style="width: ${questProgress}%"
          ></div>
        </div>

        <p>
          ${questProgress}% of all available quests have been completed.
        </p>
      </article>

      ${createFeaturedCharacterPanel(featuredCharacter)}

      <article class="dashboard-panel">
        <div class="dashboard-panel-header">
          <div>
            <p class="dashboard-card-label">Current Status</p>
            <h3>Adventure Summary</h3>
          </div>
        </div>

        <div class="dashboard-summary-list">
          <div>
            <span>Available heroes</span>
            <strong>${dashBoardData.characterCount}</strong>
          </div>

          <div>
            <span>Open adventures</span>
            <strong>${dashBoardData.activeQuests}</strong>
          </div>

          <div>
            <span>Market supply</span>
            <strong>${dashBoardData.totalShopStock}</strong>
          </div>
        </div>
      </article>
    </div>
  `;
}

// ==========================
// Featured character panel
// ==========================

function createFeaturedCharacterPanel(featuredCharacter) {
  if (!featuredCharacter) {
    return `
      <article class="dashboard-panel featured-character-panel">
        <p class="dashboard-card-label">Featured Hero</p>
        <h3>No characters available</h3>
      </article>
    `;
  }

  return `
    <article class="dashboard-panel featured-character-panel">
      <div class="dashboard-panel-header">
        <div>
          <p class="dashboard-card-label">Featured Hero</p>
          <h3>${featuredCharacter.name}</h3>
        </div>

        <span>Level ${featuredCharacter.level}</span>
      </div>

      <div class="featured-character-details">
        <div class="featured-character-avatar">🧙</div>

        <div class="featured-character-stats">
          <p>
            <span>Class</span>
            <strong>${featuredCharacter.class}</strong>
          </p>

          <p>
            <span>HP</span>
            <strong>${featuredCharacter.hp}</strong>
          </p>

          <p>
            <span>Mana</span>
            <strong>${featuredCharacter.mana}</strong>
          </p>

          <p>
            <span>Gold</span>
            <strong>${featuredCharacter.gold}</strong>
          </p>

          <p>
            <span>XP</span>
            <strong>${featuredCharacter.xp}</strong>
          </p>
        </div>
      </div>
    </article>
  `;
}
