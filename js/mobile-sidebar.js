const mainMenuBtn = document.querySelector(".menu-bar-btn");
const sidebar = document.querySelector(".sidebar");
const sidebarOverlay = document.querySelector(".main-container");
const closeMenuBtn = document.querySelector(".close-menu-btn");

// Open Main Menu Button
mainMenuBtn.addEventListener("click", () => {
    sidebar.classList.add("open");
    sidebarOverlay.classList.add("open");
});

// Close Main Menu
closeMenuBtn.addEventListener("click", () => {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("open");
})