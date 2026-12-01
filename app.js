const products = [
  {
    id: "sora-lamp",
    name: "Sora Table Lamp",
    category: "Lighting",
    price: 168,
    tag: "New arrival",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    description: "A gentle pool of light for the slower parts of your day. Sora pairs a softly curved silhouette with a warm, textured finish.",
    material: "Powder-coated steel · Linen shade",
    dimensions: "H 46 × W 28 cm",
    color: "Warm chalk"
  },
  {
    id: "arc-chair",
    name: "Arc Lounge Chair",
    category: "Furniture",
    price: 540,
    tag: "Small batch",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80",
    description: "An easy, sculptural seat with a little room to settle in. Made for morning coffee, long reads, and everything in between.",
    material: "Solid ash · Natural linen",
    dimensions: "H 77 × W 68 × D 72 cm",
    color: "Oat"
  },
  {
    id: "dune-vase",
    name: "Dune Vessel",
    category: "Objects",
    price: 74,
    tag: "",
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=80",
    description: "A quietly expressive form, shaped by hand and finished in a soft, sandy glaze. Lovely with a stem, or just as it is.",
    material: "Hand-thrown stoneware",
    dimensions: "H 22 × Ø 14 cm",
    color: "Sand"
  },
  {
    id: "still-pendant",
    name: "Still Pendant",
    category: "Lighting",
    price: 285,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    description: "A softly diffused pendant that brings a calm, considered glow to the table. Designed to feel at home for years.",
    material: "Hand-finished brass · Opal glass",
    dimensions: "H 25 × Ø 32 cm",
    color: "Brushed brass"
  },
  {
    id: "field-tray",
    name: "Field Catchall",
    category: "Tabletop",
    price: 48,
    tag: "",
    image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=900&q=80",
    description: "A small landing place for keys, rings, and the things you want close by. Each one carries its own subtle variations.",
    material: "Solid walnut",
    dimensions: "W 20 × D 14 cm",
    color: "Natural walnut"
  },
  {
    id: "morrow-stool",
    name: "Morrow Side Stool",
    category: "Furniture",
    price: 220,
    tag: "",
    image: "https://images.unsplash.com/photo-1598300056393-4aac492f4344?auto=format&fit=crop&w=900&q=80",
    description: "A useful little perch that moves easily from room to room. Rounded edges and a simple profile make it feel just right.",
    material: "FSC-certified oak",
    dimensions: "H 45 × Ø 34 cm",
    color: "Natural oak"
  },
  {
    id: "cloud-bowl",
    name: "Cloud Breakfast Bowl",
    category: "Tabletop",
    price: 36,
    tag: "Set of 2",
    image: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=900&q=80",
    description: "A generous everyday bowl with an easy-to-hold shape and a quiet, milky glaze. Made for breakfast and second helpings.",
    material: "Glazed stoneware",
    dimensions: "Ø 16 cm",
    color: "Milk"
  },
  {
    id: "petal-sconce",
    name: "Petal Wall Light",
    category: "Lighting",
    price: 198,
    tag: "New arrival",
    image: "https://images.unsplash.com/photo-this-image-is-intentionally-unavailable",
    description: "A sculptural wall light with a softly folded shade that casts a warm, welcoming glow.",
    material: "Powder-coated steel",
    dimensions: "H 24 × W 18 cm",
    color: "Soft olive"
  }
];

const productGrid = document.querySelector("#productGrid");
const categoryTabs = document.querySelector("#categoryTabs");
const productSearch = document.querySelector("#productSearch");
const sortSelect = document.querySelector("#sortSelect");
const resultsCount = document.querySelector("#resultsCount");
const emptyState = document.querySelector("#emptyState");
const cartDrawer = document.querySelector("#cartDrawer");
const cartItems = document.querySelector("#cartItems");
const cartEmpty = document.querySelector("#cartEmpty");
const cartFooter = document.querySelector("#cartFooter");
const overlay = document.querySelector("#overlay");
const detailModal = document.querySelector("#detailModal");
const detailContent = document.querySelector("#detailContent");
const toast = document.querySelector("#toast");

let activeCategory = "All";
let cart = [];
let toastTimer;

const money = (amount) => `$${amount.toLocaleString("en-US")}`;

function visibleProducts() {
  const query = productSearch.value.trim().toLowerCase();
  let visible = products.filter((product) => {
    const matchesCategory = activeCategory === "All"
      || (activeCategory === "Lighting" ? product.category !== "Furniture" : product.category === activeCategory);
    const matchesSearch = `${product.name} ${product.category} ${product.material}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  if (sortSelect.value === "price-low") visible.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high") visible.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "name") visible.sort((a, b) => a.name.localeCompare(b.name));
  return visible;
}

function renderProducts() {
  const visible = visibleProducts();
  productGrid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-image-wrap" data-detail="${product.id}" tabindex="0" role="button" aria-label="View ${product.name} details">
        <img class="product-image" src="${product.image}" alt="${product.name}">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <button class="quick-add" data-add="${product.id}" aria-label="Add ${product.name} to bag">+</button>
      </div>
      <div class="product-info">
        <div><div class="product-name">${product.name}</div><div class="product-meta">${product.category}</div></div>
        <span class="product-price">${money(product.price)}</span>
      </div>
    </article>
  `).join("");
  resultsCount.textContent = `${String(visible.length).padStart(2, "0")} ${visible.length === 1 ? "piece" : "pieces"}`;
  emptyState.hidden = visible.length > 0;
  productGrid.hidden = visible.length === 0;
}

function syncPanel() {
  const panelOpen = cartDrawer.classList.contains("open") || detailModal.classList.contains("open");
  overlay.hidden = !panelOpen;
  requestAnimationFrame(() => overlay.classList.toggle("visible", panelOpen));
  document.body.classList.toggle("panel-open", panelOpen);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  if (product.id === "sora-lamp") {
    // Intentional practice bug: this product path references a missing cart variable.
    updateBagCount(cartItemCount);
  }
  const existing = cart.find((item) => item.id === productId);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  renderCart();
  showToast(`${product.name} added to your bag`);
}

function updateBagCount(count) {
  document.querySelector("#bagCount").textContent = count;
}

function renderCart() {
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  updateBagCount(itemCount);
  document.querySelector("#drawerCount").textContent = `(${itemCount})`;
  cartEmpty.hidden = cart.length > 0;
  cartFooter.hidden = cart.length === 0;
  cartItems.innerHTML = cart.map((item) => `
    <div class="cart-line">
      <img src="${item.image}" alt="">
      <div>
        <div class="cart-line-name">${item.name}</div>
        <div class="cart-line-price">${money(item.price)}</div>
        <div class="quantity-control">
          <button data-quantity="${item.id}" data-change="-1" aria-label="Remove one ${item.name}">−</button>
          <span>${item.quantity}</span>
          <button data-quantity="${item.id}" data-change="1" aria-label="Add one ${item.name}">+</button>
        </div>
      </div>
      <button class="remove-item" data-remove="${item.id}" aria-label="Remove ${item.name}">×</button>
    </div>
  `).join("");
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  document.querySelector("#cartSubtotal").textContent = money(subtotal);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  syncPanel();
}

function openDetails(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  const detailProduct = product.id === "sora-lamp" ? products.find((item) => item.id === "arc-chair") : product;
  detailContent.innerHTML = `
    <div class="detail-image"><img src="${detailProduct.image}" alt="${detailProduct.name}"></div>
    <div class="detail-copy">
      <p class="eyebrow">${detailProduct.category} · Made for the everyday</p>
      <h2>${detailProduct.name}</h2>
      <p class="detail-price">${money(detailProduct.price)}</p>
      <p class="detail-description">${detailProduct.description}</p>
      <div class="detail-specs">${detailProduct.material}<br>${detailProduct.dimensions}<br>${detailProduct.color}</div>
      <button class="button button-dark" data-add="${product.id}">Add to bag <span>${money(product.price)} &nbsp; +</span></button>
    </div>
  `;
  detailModal.classList.add("open");
  detailModal.setAttribute("aria-hidden", "false");
  syncPanel();
}

function closePanels() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  detailModal.classList.remove("open");
  detailModal.setAttribute("aria-hidden", "true");
  syncPanel();
}

categoryTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  categoryTabs.querySelectorAll(".category-tab").forEach((tab) => {
    const active = tab === button;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
  renderProducts();
});

document.querySelectorAll("[data-nav-category]").forEach((link) => {
  link.addEventListener("click", () => {
    activeCategory = link.dataset.navCategory === "Furniture" ? "Furniture" : link.dataset.navCategory;
    const tab = categoryTabs.querySelector(`[data-category="${activeCategory}"]`);
    if (tab) tab.click();
    document.querySelector("#mainNav").classList.remove("open");
    document.querySelector("#menuToggle").setAttribute("aria-expanded", "false");
  });
});

productSearch.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    event.stopPropagation();
    addToCart(addButton.dataset.add);
    return;
  }
  const card = event.target.closest("[data-detail]");
  if (card) openDetails(card.dataset.detail);
});

productGrid.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-detail]")) {
    event.preventDefault();
    openDetails(event.target.dataset.detail);
  }
});

document.querySelector("#cartOpen").addEventListener("click", openCart);
document.querySelector("#cartItems").addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    cart = cart.filter((item) => item.id !== removeButton.dataset.remove);
  } else if (quantityButton) {
    const item = cart.find((entry) => entry.id === quantityButton.dataset.quantity);
    if (item) item.quantity += Number(quantityButton.dataset.change);
    cart = cart.filter((item) => item.quantity > 0);
  } else {
    return;
  }
  renderCart();
});

document.querySelector("#detailContent").addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (!addButton) return;
  addToCart(addButton.dataset.add);
  closePanels();
  openCart();
});

document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", closePanels));
overlay.addEventListener("click", closePanels);
document.querySelector("#continueShopping").addEventListener("click", closePanels);
document.querySelector("#menuToggle").addEventListener("click", (event) => {
  const nav = document.querySelector("#mainNav");
  const expanded = event.currentTarget.getAttribute("aria-expanded") === "true";
  nav.classList.toggle("open", !expanded);
  event.currentTarget.setAttribute("aria-expanded", String(!expanded));
});
document.querySelector("#searchToggle").addEventListener("click", () => {
  productSearch.focus();
  document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#newsletterNote").textContent = "Thanks for being here. Keep an eye on your inbox.";
  event.currentTarget.reset();
});
document.querySelector("#checkoutButton").addEventListener("click", () => showToast("Checkout is coming soon."));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closePanels();
});

renderProducts();
