const menu = document.querySelector(".menu");
const menuItems = document.querySelectorAll(".menuItem");
const hamburger = document.querySelector(".hamburger");

function openMenu() {
  menu.classList.add("showMenu");
  hamburger.classList.add("change");
  hamburger.style.position = "fixed";
  hamburger.style.top = "1rem";
  hamburger.style.right = "1rem";
}

function closeMenu() {
  menu.classList.remove("showMenu");
  hamburger.classList.remove("change");
  hamburger.style.position = "absolute";
  hamburger.style.top = "1rem";
  hamburger.style.right = "1rem";
}

function toggleMenu() {
  if (menu.classList.contains("showMenu")) {
    closeMenu();
  } else {
    openMenu();
  }
}

hamburger.addEventListener("click", toggleMenu);
