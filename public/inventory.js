async function loadCharacterInventory(characterId) {
  const response = await fetch(`/api/characters/${characterId}/inventory`);

  if (!response.ok) {
    throw new Error("Could not load character inventory.");
  }

  return response.json();
}

function renderCharacterInventory(inventory) {
  if (inventory.length === 0) {
    return `
      <p>Inventory is empty.</p>
    `;
  }

  return inventory
    .map(
      (inventoryEntry) => `
        <div class="inventory-item">

          <strong>${inventoryEntry.item.name}</strong>

          <span>
            ${inventoryEntry.item.type}
            × ${inventoryEntry.quantity}
          </span>

        </div>
      `,
    )
    .join("");
}
