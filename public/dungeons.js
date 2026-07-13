const dungeonsContainer = document.querySelector("#dungeons");

async function loadDungeons() {
  try {
    const response = await fetch("/api/dungeons");
    if (!response.ok) {
      throw new Error("Could not load characters.");
    }
    const dungeons = await response.json();
    renderDungeons(dungeons);
  } catch (error) {
    showError(error.message);
  }
}

function renderDungeons(dungeons) {
  dungeonsContainer.innerHTML = dungeons
    .map(
      (dungeon) => `<article class= 'card dungeon-card'>
        <h3>${dungeon.name}</h3>
        <p>Difficulty: ${dungeon.difficulty}</p>
        <p>Required Level: ${dungeon.requiredLevel}</p>
        <ul>Rewards: <li>${dungeon.rewardGold} gold</li> <li>${dungeon.rewardXp} XP</li></ul>
        </article>`,
    )
    .join("");
}
