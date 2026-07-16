const resetGameButton = document.querySelector("#reset-game-button");

resetGameButton.addEventListener("click", async () => {
  try {
    const result = await resetGameApi();

    console.log(result.message);

    await loadDashBoard();
    await loadCharacters();
    await loadDungeons();
    await loadQuests();
    await loadQuestCharacters();
    await loadShop();
    await loadShopCharacters();
    await loadEventCharacters();

    alert(result.message);
  } catch (error) {
    console.error(error);
    showError(error.message);
  }
});
