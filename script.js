  const menuToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu-items");

  menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
  });