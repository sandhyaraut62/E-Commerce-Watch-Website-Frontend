document.addEventListener("DOMContentLoaded", () => {
  const cartCountElement = document.querySelector(".cart-item-count-quantity");
  let cartCount = 0;
  const addToCartButtons = document.querySelectorAll(".buy-button");
  addToCartButtons.forEach((button) => {
      button.addEventListener("click", () => {
          cartCount++;
          cartCountElement.textContent = cartCount;
          alert("Item added to cart!");
      });
  });
});

  