const combatCharacterSelect = document.querySelector(
  "#combat-character-select",
);
const combatPanel = document.querySelector("#combat-panel");

const combatState = {
  hero: null,
  enemies: [],
  currentEnemyIndex: 0,
  active: false,
  logs: [],
  dungeon: null,
};

function calculateDamage(attacker, defender) {
  const baseDamage = attacker.attack;
  const defense = defender.defense;

  const reducedDefense = Math.floor(defense / 2);

  const damage = baseDamage - reducedDefense;

  return damage > 0 ? damage : 1;
}

function attack(attacker, defender) {
  const damage = calculateDamage(attacker, defender);
  const newHP = Math.max(0, defender.hp - damage);

  defender.hp = newHP;
  return damage;
}

function isDefeated(defender) {
  return defender.hp === 0;
}

function performCombatRound(hero, enemy) {
  const heroDamage = attack(hero, enemy);

  if (isDefeated(enemy)) {
    return {
      heroDamage: heroDamage,
      enemyDamage: 0,
      enemyDefeated: true,
      heroDefeated: false,
    };
  }

  const enemyDamage = attack(enemy, hero);
  return {
    heroDamage: heroDamage,
    enemyDamage: enemyDamage,
    enemyDefeated: false,
    heroDefeated: isDefeated(hero),
  };
}

function startCombat(hero, dungeon, enemies) {
  combatState.hero = { ...hero };
  combatState.enemies = enemies.map((enemy) => ({ ...enemy }));
  combatState.currentEnemyIndex = 0;
  combatState.active = true;
  combatState.logs = [];
  combatState.dungeon = { ...dungeon };
}

function getCurrentEnemy() {
  return combatState.enemies[combatState.currentEnemyIndex];
}

async function grantCombatRewards() {
  const hero = combatState.hero;
  const dungeon = combatState.dungeon;
  const rewards = await rewardCombatApi(hero.id, dungeon.id);
  const rewardLog = `${hero.name} received ${rewards.rewardGold} gold and ${rewards.rewardXp} experience points.`;
  combatState.logs.push(rewardLog);
}

async function handleAttack() {
  if (!combatState.active) {
    return;
  }
  const hero = combatState.hero;
  const enemy = getCurrentEnemy();
  const roundResult = performCombatRound(hero, enemy);

  const heroLog = `${hero.name} attacks ${enemy.name} for ${roundResult.heroDamage} damage. ${enemy.name} has ${enemy.hp} HP remaining.`;
  combatState.logs.push(heroLog);

  if (roundResult.enemyDamage > 0) {
    const enemyLog = `${enemy.name} attacks ${hero.name} for ${roundResult.enemyDamage} damage. ${hero.name} has ${hero.hp} HP remaining.`;
    combatState.logs.push(enemyLog);
  }

  if (roundResult.heroDefeated) {
    combatState.active = false;
    const defeatHeroLog = `${hero.name} has been defeated!`;
    combatState.logs.push(defeatHeroLog);
    return;
  }
  if (roundResult.enemyDefeated) {
    const defeatEnemyLog = `${enemy.name} has been defeated!`;
    combatState.logs.push(defeatEnemyLog);
    combatState.currentEnemyIndex += 1;

    if (combatState.currentEnemyIndex >= combatState.enemies.length) {
      combatState.active = false;
      const victoryLog = "Dungeon cleared. Victory!";
      combatState.logs.push(victoryLog);

      try {
        await grantCombatRewards();
      } catch (error) {
        const rewardErrorLog = `Error granting rewards: ${error.message}`;
        combatState.logs.push(rewardErrorLog);
      }
    } else {
      const nextEnemy = getCurrentEnemy();
      const nextEnemyLog = `${nextEnemy.name} enters the battle!`;
      combatState.logs.push(nextEnemyLog);
    }
    return;
  }
}

async function loadCombatCharacters() {
  try {
    const characters = await getCharacters();

    renderCombatCharacterOptions(characters);
  } catch (error) {
    showError(error.message);
  }
}

function renderCombatCharacterOptions(characters) {
  combatCharacterSelect.innerHTML = `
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

function addEnterDungeonButtonEvents() {
  const enterDungeonButtons = document.querySelectorAll(
    ".enter-dungeon-button",
  );

  for (const button of enterDungeonButtons) {
    button.addEventListener("click", () => {
      const dungeonId = Number(button.dataset.dungeonId);

      enterDungeon(dungeonId);
    });
  }
}

async function enterDungeon(dungeonId) {
  try {
    showError("");

    const characterId = Number(combatCharacterSelect.value);

    if (!characterId) {
      throw new Error("Please select a character.");
    }

    const hero = await getCharacterById(characterId);

    const dungeon = await getDungeonById(dungeonId);

    const enemies = await getDungeonEnemies(dungeonId);

    if (hero.level < dungeon.requiredLevel) {
      throw new Error(
        `Your character's level is too low to enter this dungeon. Required level: ${dungeon.requiredLevel}.`,
      );
    }
    if (enemies.length === 0) {
      throw new Error("No enemies found in this dungeon.");
    }
    startCombat(hero, dungeon, enemies);
    renderCombat();
  } catch (error) {
    showError(error.message);
  }
}

function renderCombat() {
  const dungeon = combatState.dungeon;
  const hero = combatState.hero;
  const enemy = getCurrentEnemy();

  combatPanel.classList.remove("hidden");
  if (isDefeated(hero)) {
    combatPanel.innerHTML = `
    <h2>Dungeon: ${dungeon.name}</h2>

    <p>
      ${hero.name} has been defeated!
      You have failed to clear the dungeon.
    </p>

    <div id="combat-log">
      ${combatState.logs.map((log) => `<p>${log}</p>`).join("")}
    </div>
  `;

    return;
  }
  if (!enemy) {
    combatPanel.innerHTML = `
        <h2>Dungeon: ${dungeon.name}</h2>
        <p>All enemies defeated! You have cleared the dungeon.</p>
  
        <div id="combat-log">
          ${combatState.logs.map((log) => `<p>${log}</p>`).join("")}
        </div>
      `;

    return;
  }
  combatPanel.innerHTML = `
      <h2>Dungeon: ${dungeon.name}</h2>
  
      <div class="combat-characters">
        <article class="combat-character">
          <p>Name: ${hero.name}</p>
          <p>HP: ${hero.hp}</p>
          <p>Attack: ${hero.attack}</p>
          <p>Defense: ${hero.defense}</p>
        </article>
  
        <article class="combat-enemy">
          <p>Name: ${enemy.name}</p>
          <p>HP: ${enemy.hp}</p>
          <p>Attack: ${enemy.attack}</p>
          <p>Defense: ${enemy.defense}</p>
        </article>
      </div>
  
      <button id="combat-attack-button" type="button">
        Attack
      </button>
  
      <div id="combat-log">
        ${combatState.logs.map((log) => `<p>${log}</p>`).join("")}
      </div>
    `;
  const attackButton = document.querySelector("#combat-attack-button");

  attackButton.addEventListener("click", async () => {
    await handleAttack();
    renderCombat();
  });
}

loadCombatCharacters();
