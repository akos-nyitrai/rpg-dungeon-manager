const questsContainer = document.querySelector("#quests");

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

function renderQuests(quests) {
  questsContainer.innerHTML = quests
    .map(
      (quest) => `
        <article class='card quest-card'>
          <h3>${quest.name}</h3>
          <p>${quest.description}</p>
          <p>Required level: ${quest.requiredLevel}</p>
          <ul>Rewards: 
          <li>${quest.rewardGold} gold </li>
          <li>${quest.rewardXp} XP</li>
          </ul>
          <p>Completed: ${quest.completed ? "Yes" : "No"}</p>
        </article>
      `,
    )
    .join("");
}
