// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.textContent = isOpen ? "×" : "☰";
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Menu category filter
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;

    menuCards.forEach(card => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !matches);
    });
  });
});

// Simple shopping cart (front-end demo; no payment processing)
const cart = {};
const cartOpen = document.getElementById("cartOpen");
const cartClose = document.getElementById("cartClose");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}
cartOpen.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCart();
});

document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".menu-card");
    const name = card.dataset.name;
    const price = Number(card.dataset.price);
    if (!cart[name]) cart[name] = { price, quantity: 0 };
    cart[name].quantity += 1;
    renderCart();
    showToast(`${name} added to your cart`);
  });
});

function changeQuantity(name, amount) {
  if (!cart[name]) return;
  cart[name].quantity += amount;
  if (cart[name].quantity <= 0) delete cart[name];
  renderCart();
}

function renderCart() {
  const entries = Object.entries(cart);
  const quantity = entries.reduce((sum, [, item]) => sum + item.quantity, 0);
  const total = entries.reduce((sum, [, item]) => sum + item.price * item.quantity, 0);
  cartCount.textContent = quantity;
  cartTotal.textContent = `${total.toLocaleString()} ETB`;

  if (!entries.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is waiting for something delicious.</p>';
    return;
  }

  cartItems.innerHTML = entries.map(([name, item]) => `
    <div class="cart-row">
      <div>
        <h4>${name}</h4>
        <p>${item.price.toLocaleString()} ETB each</p>
        <div class="quantity">
          <button type="button" aria-label="Decrease ${name}" data-action="minus" data-name="${name}">−</button>
          <span>${item.quantity}</span>
          <button type="button" aria-label="Increase ${name}" data-action="plus" data-name="${name}">+</button>
        </div>
      </div>
      <strong class="cart-price">${(item.price * item.quantity).toLocaleString()} ETB</strong>
    </div>
  `).join("");

  cartItems.querySelectorAll("button[data-action]").forEach(button => {
    button.addEventListener("click", () => {
      changeQuantity(button.dataset.name, button.dataset.action === "plus" ? 1 : -1);
    });
  });
}

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!Object.keys(cart).length) {
    showToast("Add a coffee before continuing");
    return;
  }
  showToast("Demo only — connect a checkout service to accept orders");
});

document.getElementById("year").textContent = new Date().getFullYear();
renderCart();
