const navigationButtons = document.querySelectorAll(".navigation-button");
const pageSections = document.querySelectorAll(".page-section");

function showSection(sectionId) {
  const selectedSection = document.getElementById(sectionId);

  if (!selectedSection) {
    console.error(`Section not found: ${sectionId}`);
    return;
  }

  for (const section of pageSections) {
    section.classList.remove("active-section");
    section.classList.add("hidden-section");
  }

  selectedSection.classList.remove("hidden-section");
  selectedSection.classList.add("active-section");
}

function updateNavigationButtons(activeButton) {
  for (const button of navigationButtons) {
    button.classList.remove("active");
  }

  activeButton.classList.add("active");
}

function initializeNavigation() {
  for (const button of navigationButtons) {
    button.addEventListener("click", () => {
      const sectionId = button.dataset.section;

      if (!sectionId) {
        return;
      }

      showSection(sectionId);
      updateNavigationButtons(button);
    });
  }

  const activeButton = document.querySelector(".navigation-button.active");

  if (activeButton) {
    showSection(activeButton.dataset.section);
  }
}

initializeNavigation();
