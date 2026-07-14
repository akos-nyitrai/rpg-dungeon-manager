const itemsContainer = document.querySelector("#items");

const itemModal = document.querySelector("#item-modal");
const itemDetailsContainer = document.querySelector("#item-details");
const closeitemModalButton = document.querySelector("#close-item-modal");

async function loadShop() {
  try {
    const shopResponse = await fetch("/api/shop");
    const itemResponse = await fetch("/api/items");
    if (!shopResponse.ok) {
      throw new Error("Could not load shop.");
    }

    if (!itemResponse.ok) {
      throw new Error("Could not load items.");
    }

    const shop = await shopResponse.json();
    const items = await itemResponse.json();

    renderShop(shop, items);
  } catch (error) {
    showError(error.message);
  }
}

function renderShop(shop, items) {
  itemsContainer.innerHTML = shop
    .map((shopEntry) => createShopCard(shopEntry, items))
    .join("");

  addBuyButtonEvents();
}

function createShopCard(shopEntry, items) {
  const selectedItem = items.find((item) => item.id === shopEntry.itemId);

  if (!selectedItem) {
    return `
      <article class = "card shop-card">
        <h3>Unknown item</h3>
        <p>Price: ${shopEntry.price} gold</p>
        <p>Stock: ${shopEntry.stock}</p>
      </article>
      `;
  }
  return `
      <article class="card shop-card">
      <h3>${selectedItem.name}</h3>

      <p>Type: ${selectedItem.type}</p>
      <p>Attack: ${selectedItem.attack}</p>
      <p>Defense: ${selectedItem.defense}</p>
      <p>Price: ${shopEntry.price} gold</p>
      <p>Stock: ${shopEntry.stock}</p>

      <button
        type="button"
        class="buy-button"
        data-shop-id="${shopEntry.id}"
      >
        Buy
      </button>
    </article>
  `;
}

// async function loadItemDetails(itemId) {
//     try {
//         const response = await fetch(`/api/items/${itemId}`)

//          if (!response.ok) {
//       throw new Error("Could not load item details.");

//       const item = await response.json()

//       renderItemDetails()
//     }
//     }
// }
