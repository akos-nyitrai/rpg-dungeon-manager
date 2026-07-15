const generateEventButton = document.querySelector("#generate-event-button");
const eventContainer = document.querySelector("#event-container");
const eventCharacterSelect = document.querySelector("#event-character-select");
let currentEvent = null;

generateEventButton.addEventListener("click", async () => {
  try {
    showError("");
    const response = await fetch("/api/events/random");
    if (!response.ok) {
      throw new Error("Could not load random event.");
    }
    const event = await response.json();
    currentEvent = event;
    renderRandomEvent(event);
  } catch (error) {
    showError(error.message);
  }
});

function renderRandomEvent(event) {
  eventContainer.innerHTML = `
    <article class="event-card">
      <h3>${event.title}</h3>
      <p>
        <strong>Description:</strong>
        ${event.description}
      </p>
      <p>
        <strong>Type:</strong>
        ${event.type}
      </p>
      <p>
        <strong>HP:</strong>
        ${event.effect.hp > 0 ? "+" : ""}${event.effect.hp}
      </p>
      <p>
        <strong>Mana:</strong>
        ${event.effect.mana > 0 ? "+" : ""}${event.effect.mana}
      </p>
      <p>
        <strong>Gold:</strong>
        ${event.effect.gold > 0 ? "+" : ""}${event.effect.gold}
      </p>
      <p>
        <strong>XP:</strong>
        ${event.effect.xp > 0 ? "+" : ""}${event.effect.xp}
      </p>
      <button id="apply-event-button" type="button">
        Apply Event
      </button>
    </article>
  `;

  const applyEventButton = document.querySelector("#apply-event-button");
  applyEventButton.addEventListener("click", applyEvent);
}

async function applyEvent() {
  try {
    showError("");
    const characterId = Number(eventCharacterSelect.value);
    if (!characterId) {
      throw new Error("Please select a character.");
    }
    if (!currentEvent) {
      throw new Error("Please generate an event first.");
    }
    const response = await fetch("/api/events/apply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        characterId: characterId,
        eventId: currentEvent.id,
      }),
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || "Could not apply the event.");
    }
    eventContainer.innerHTML = `
      <p class="event-message">
        ${result.message}
      </p>
    `;
    currentEvent = null;
    await loadCharacters();
    if (openCharacterId === characterId) {
      await loadCharacterDetails(characterId);
    }
  } catch (error) {
    showError(error.message);
  }
}
async function loadEventCharacters() {
  try {
    const response = await fetch("/api/characters");
    if (!response.ok) {
      throw new Error("Could not load characters.");
    }
    const characters = await response.json();
    eventCharacterSelect.innerHTML = `
      <option value="">
        Select a character
      </option>
    `;

    characters.forEach((character) => {
      eventCharacterSelect.innerHTML += `
        <option value="${character.id}">
          ${character.name}
        </option>
      `;
    });
  } catch (error) {
    showError(error.message);
  }
}

loadEventCharacters();
