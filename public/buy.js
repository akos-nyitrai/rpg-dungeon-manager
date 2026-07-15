const shopCharacterSelect = document.querySelector("#shop-character-select");

const shopMessage = document.querySelector("#shop-message");

async function loadShopCharacters() {
  try {
    const response = await fetch("/api/characters");

    if (!response.ok) {
      throw new Error("Could not load characters for the shop.");
    }

    const characters = await response.json();

    renderShopCharacterOptions(characters);
  } catch (error) {
    showShopMessage(error.message, true);
  }
}

function renderShopCharacterOptions(characters) {
  shopCharacterSelect.innerHTML = `
    <option value="">Select a character</option>

    ${characters
      .map(
        (character) => `
          <option value="${character.id}">
            ${character.name} - ${character.gold} gold
          </option>
        `,
      )
      .join("")}
  `;
}

function addBuyButtonEvents() {
  const buyButtons = document.querySelectorAll(".buy-button");

  for (const button of buyButtons) {
    button.addEventListener("click", () => {
      const characterId = shopCharacterSelect.value;
      const shopId = button.dataset.shopId;

      if (!characterId) {
        showShopMessage("Please select a character first.", true);
        return;
      }

      buyItem(characterId, shopId);
    });
  }
}

async function buyItem(characterId, shopId) {
  try {
    const result = await buyShopItem(characterId, shopId);

    showShopMessage(result.message, false);

    await loadShop();
    await loadShopCharacters();
    await loadCharacters();
    await loadDashBoard();
  } catch (error) {
    showShopMessage(error.message, true);
  }
}

function showShopMessage(message, isError) {
  shopMessage.textContent = message;

  if (isError) {
    shopMessage.classList.add("shop-error");
    shopMessage.classList.remove("shop-success");
  } else {
    shopMessage.classList.add("shop-success");
    shopMessage.classList.remove("shop-error");
  }
}
