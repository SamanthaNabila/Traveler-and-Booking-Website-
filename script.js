const menuToggle = document.getElementById("mobile-menu-toggle");
const mobileMenu = document.getElementById("mobile-menu-items");

menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
  if (mobileMenu.classList.contains("active")) {
    menuToggle.innerHTML = `<i class="fa-solid fa-xmark"></i>`;
  } else menuToggle.innerHTML = `<i class="fa-solid fa-bars"></i>`;
});
