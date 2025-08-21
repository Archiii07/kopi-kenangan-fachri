// Toggle Class Active Hamburger Menu
const navbarNav = document.querySelector(".navbar-nav");
document.querySelector("#hamburger-menu").onclick = (e) => {
  navbarNav.classList.toggle("active");
  e.preventDefault();
};

// Toggle Class Active Untuk Search Form
const searchForm = document.querySelector(".search-form");
const searchBox = document.querySelector("#search-box");
document.querySelector("#search-button").onclick = (e) => {
  searchForm.classList.toggle("active");
  searchBox.focus();
  e.preventDefault();
};

// Toggle Class Active Untuk Shopping Cart
const shoppingCart = document.querySelector(".shopping-cart");
document.querySelector("#shopping-cart-button").onclick = (e) => {
  shoppingCart.classList.toggle("active");
  e.preventDefault();
};

// Klik Di Luar Element
const hm = document.querySelector("#hamburger-menu");
const sb = document.querySelector("#search-button");
const sc = document.querySelector("#shopping-cart-button");
document.addEventListener("click", function (e) {
  if (!hm.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
  if (!sb.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove("active");
  }
  if (!sc.contains(e.target) && !shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove("active");
  }
});

// Modal Box
const itemDetailModal = document.querySelector("#item-detail-modal");

// Event delegation untuk tombol detail produk
document.addEventListener("click", function (e) {
  const button = e.target.closest(".item-detail-button");
  if (button) {
    e.preventDefault();
    itemDetailModal.style.display = "flex";
  }
});

// Event delegation untuk tombol close modal
document.addEventListener("click", function (e) {
  const closeBtn = e.target.closest(".close-icon");
  if (closeBtn) {
    e.preventDefault();
    itemDetailModal.style.display = "none";
    if (Alpine.store("selectedProduct")) {
      Alpine.store("selectedProduct", null);
    }
  }
});

// Klik di luar modal
window.onclick = (e) => {
  if (e.target === itemDetailModal) {
    itemDetailModal.style.display = "none";
    if (Alpine.store("selectedProduct")) {
      Alpine.store("selectedProduct", null);
    }
  }
};
