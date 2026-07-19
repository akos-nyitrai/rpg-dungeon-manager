const worldMapContainer = document.querySelector("#world-map");

// ==========================
// Load world map
// ==========================

async function loadWorldMap() {
  try {
    const [dungeons, quests] = await Promise.all([getDungeons(), getQuests()]);

    renderWorldMap(dungeons, quests);
  } catch (error) {
    showError(error.message);
  }
}

// ==========================
// Render world map
// ==========================

function renderWorldMap(dungeons, quests) {
  worldMapContainer.innerHTML = `
    <div class="world-map">
      ${dungeons.map((dungeon) => createMapLocation(dungeon)).join("")}
    </div>

    <div id="map-location-details"></div>
  `;

  addMapLocationEvents(dungeons, quests);
}

// ==========================
// Create one map location
// ==========================

function createMapLocation(dungeon) {
  const topPosition = dungeon.mapPosition?.top ?? 50;
  const leftPosition = dungeon.mapPosition?.left ?? 50;

  return `
    <button
      type="button"
      class="map-location"
      data-dungeon-id="${dungeon.id}"
      style="
        top: ${topPosition}%;
        left: ${leftPosition}%;
      "
    >
      <span class="map-location-icon">🏰</span>
      <span class="map-location-name">${dungeon.name}</span>
    </button>
  `;
}

// ==========================
// Map location events
// ==========================

function addMapLocationEvents(dungeons, quests) {
  const mapLocationButtons = document.querySelectorAll(".map-location");

  for (const button of mapLocationButtons) {
    button.addEventListener("click", () => {
      const dungeonId = Number(button.dataset.dungeonId);

      const selectedDungeon = dungeons.find(
        (dungeon) => dungeon.id === dungeonId,
      );

      const selectedQuests = quests.filter(
        (quest) => quest.dungeonId === dungeonId,
      );

      if (!selectedDungeon) {
        return;
      }

      renderMapLocationDetails(selectedDungeon, selectedQuests);
    });
  }
}
// ==========================
// Render selected location
// ==========================

function renderMapLocationDetails(dungeon, selectedQuests) {
  const mapLocationDetailsContainer = document.querySelector(
    "#map-location-details",
  );

  mapLocationDetailsContainer.innerHTML = `
    <article class="map-location-details">
      <p class="section-label">Selected location</p>

      <h3>${dungeon.name}</h3>

      <p>
        Difficulty:
        <strong>${dungeon.difficulty}</strong>
      </p>

      <p>
        Required level:
        <strong>${dungeon.requiredLevel}</strong>
      </p>

      <p>${dungeon.description || "No description available."}</p>

      <section class="map-location-quests">
        <h4>Available quests</h4>

        ${
          selectedQuests.length === 0
            ? "<p>No quests are available in this location.</p>"
            : `
              <ul>
                ${selectedQuests
                  .map(
                    (quest) => `
                      <li>
                        <strong>${quest.name}</strong>
                        <span>
                          Required level: ${quest.requiredLevel}
                        </span>
                      </li>
                    `,
                  )
                  .join("")}
              </ul>
            `
        }
      </section>

      <button
        type="button"
        class="dashboard-panel-button map-dungeon-button"
        data-dashboard-section="dungeons-section"
      >
        View dungeon
      </button>
    </article>
  `;

  addMapDungeonNavigation();
}

// ==========================
// Navigate to dungeons
// ==========================

function addMapDungeonNavigation() {
  const mapDungeonButton = document.querySelector(".map-dungeon-button");

  if (!mapDungeonButton) {
    return;
  }

  mapDungeonButton.addEventListener("click", () => {
    const sectionId = mapDungeonButton.dataset.dashboardSection;

    showSection(sectionId);

    const navigationButton = document.querySelector(
      `.navigation-button[data-section="${sectionId}"]`,
    );

    if (navigationButton) {
      updateNavigationButtons(navigationButton);
    }
  });
}

// ==========================
// Start world map
// ==========================

loadWorldMap();
