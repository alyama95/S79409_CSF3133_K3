document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const badgeEl = document.getElementById("cartCount");
  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  const toastBodyEl = document.getElementById("cartToastBody");
  const toastEl = document.getElementById("cartToast");
  const toast = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl) : null;

  const renderCart = () => {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (badgeEl) badgeEl.textContent = String(totalQty);
    if (cartTotalEl) cartTotalEl.textContent = `RM ${totalPrice.toFixed(2)}`;

    if (!cartItemsEl) return;
    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<li class="list-group-item text-muted">Your cart is empty.</li>';
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item) =>
          `<li class="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>${item.name}</strong>
              <div class="small text-muted">Qty: ${item.qty} &times; RM ${item.price.toFixed(2)}</div>
            </div>
            <span>RM ${(item.qty * item.price).toFixed(2)}</span>
          </li>`
      )
      .join("");
  };

  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price);
      const existing = cart.find((item) => item.name === name);

      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      renderCart();
      if (toastBodyEl && toast) {
        toastBodyEl.textContent = `${name} added to cart.`;
        toast.show();
      }
    });
  });

  renderCart();
});