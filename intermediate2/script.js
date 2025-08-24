// Dummy products
const products = [
  { id: 1, name: "Dress", category: "women", price: 999, img: "images/download.jpg" },
  { id: 2, name: "Jacket", category: "women", price: 55000, img: "images/jacket.jpg" },
  { id: 3, name: "Heels", category: "women", price: 1999, img: "images/heels.jpg" },
  { id: 4, name: "Earrings", category: "women", price: 2499, img: "images/earrings.jpg" }
];

let cart = [];

// Render products
function displayProducts(items) {
  const productList = document.getElementById("productList");
  if (!productList) return;
  productList.innerHTML = "";
  items.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productList.appendChild(card);
  });
}

// Add to cart
function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${item.name} added to cart!`);
}

// Show cart
function displayCart() {
  const cartItems = document.getElementById("cartItems");
  const totalPriceElem = document.getElementById("totalPrice");
  if (!cartItems) return;

  cart = JSON.parse(localStorage.getItem("cart")) || [];
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <span>${item.name} - ₹${item.price}</span>
      <button class="btn" onclick="removeFromCart(${index})">Remove</button>
    `;
    cartItems.appendChild(div);
  });

  totalPriceElem.innerText = `₹${total}`;
}

// Remove from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// Checkout
const checkoutBtn = document.getElementById("checkoutBtn");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    alert("Checkout successful! Order placed 🎉");
    localStorage.removeItem("cart");
    displayCart();
  });
}

// Filters
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");

if (categoryFilter) {
  categoryFilter.addEventListener("change", () => {
    let filtered = products;
    if (categoryFilter.value !== "all") {
      filtered = products.filter(p => p.category === categoryFilter.value);
    }
    displayProducts(filtered);
  });
}

if (sortFilter) {
  sortFilter.addEventListener("change", () => {
    let sorted = [...products];
    if (sortFilter.value === "low-high") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortFilter.value === "high-low") {
      sorted.sort((a, b) => b.price - a.price);
    }
    displayProducts(sorted);
  });
}

// Init
displayProducts(products);
displayCart();
