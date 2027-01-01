// TasteBox Meal Prep — practice website. All data below is sample data.
const menu = [
  { name: "Grilled Chicken Bowl", category: "high-protein", calories: 520, price: 750, detail: "Chicken, rice and seasonal vegetables (sample dish)." },
  { name: "Daal & Brown Rice", category: "vegetarian", calories: 430, price: 500, detail: "Lentils with brown rice and salad (sample dish)." },
  { name: "Garden Salad Box", category: "low-calorie", calories: 280, price: 550, detail: "Mixed greens, chickpeas and yogurt dressing (sample dish)." },
  { name: "Beef Stir-Fry", category: "high-protein", calories: 610, price: 900, detail: "Beef strips with peppers and noodles (sample dish)." },
  { name: "Vegetable Biryani", category: "vegetarian", calories: 540, price: 600, detail: "Spiced rice with mixed vegetables and raita (sample dish)." },
  { name: "Chicken Soup & Roll", category: "low-calorie", calories: 320, price: 480, detail: "Clear chicken soup with a wholemeal roll (sample dish)." }
];

let activeFilter = "all";
const cart = new Map(); // name -> quantity
const grid = document.getElementById("menuGrid");
const count = document.getElementById("menuCount");

function renderMenu() {
  const query = document.getElementById("menuSearch").value.trim().toLowerCase();
  const visible = menu.filter(item =>
    (activeFilter === "all" || item.category === activeFilter) &&
    item.name.toLowerCase().includes(query));
  grid.innerHTML = visible.length ? visible.map(item =>
    `<article><span class="tag">${item.category}</span><h3>${item.name}</h3>
     <p>${item.detail}</p><p class="muted">${item.calories} kcal (sample)</p>
     <p class="price">PKR ${item.price.toLocaleString("en-PK")}</p>
     <button class="btn small" data-add="${item.name}">Add to cart</button></article>`
  ).join("") : "<p>No sample dishes match your search.</p>";
  count.textContent = `Showing ${visible.length} of ${menu.length} sample dishes.`;
  grid.querySelectorAll("[data-add]").forEach(btn =>
    btn.addEventListener("click", () => addToCart(btn.dataset.add)));
}
renderMenu();

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderMenu();
  });
});
document.getElementById("menuSearch").addEventListener("input", renderMenu);

function addToCart(name) {
  cart.set(name, (cart.get(name) || 0) + 1);
  renderCart();
}
function renderCart() {
  const box = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  let items = 0, total = 0;
  if (cart.size === 0) {
    box.innerHTML = '<p class="muted">Your cart is empty. Add dishes from the menu above.</p>';
    totalEl.textContent = "";
  } else {
    box.innerHTML = [...cart.entries()].map(([name, qty]) => {
      const item = menu.find(m => m.name === name);
      items += qty; total += item.price * qty;
      return `<div class="cart-row"><span>${name} × ${qty}</span><strong>PKR ${(item.price * qty).toLocaleString("en-PK")}</strong></div>`;
    }).join("");
    totalEl.textContent = `Sample total: PKR ${total.toLocaleString("en-PK")} (demo cart — no order is placed).`;
  }
  document.getElementById("cartCount").textContent = items;
}
document.getElementById("clearCart").addEventListener("click", () => { cart.clear(); renderCart(); });

// Weekly plan calculator
document.getElementById("planForm").addEventListener("submit", e => {
  e.preventDefault();
  const meals = Number(document.getElementById("mealsPerDay").value);
  const days = Number(document.getElementById("daysPerWeek").value);
  const price = Number(document.getElementById("mealPrice").value);
  const delivery = document.getElementById("delivery").checked ? 300 : 0;
  const out = document.getElementById("planResult");
  if (!price || price < 100) { out.textContent = "Please enter a sample meal price of at least PKR 100."; return; }
  const weeklyMeals = meals * days;
  const total = weeklyMeals * price + delivery;
  out.textContent = `${weeklyMeals} meals/week — sample weekly cost: PKR ${total.toLocaleString("en-PK")}${delivery ? " (including sample delivery)" : ""}.`;
});

// FAQ + mobile nav
const faqs = [
  ["How long do the meals stay fresh?", "A real service would state storage guidance; this practice site uses sample text only."],
  ["Can I pause my plan?", "In this demo there is no account or payment — the plan builder is a calculator only."],
  ["Is this a real business?", "No. TasteBox Meal Prep is a practice project with sample dishes and prices."]
];
document.getElementById("faqList").innerHTML = faqs.map(([q, a]) =>
  `<details><summary>${q}</summary><p>${a}</p></details>`).join("");

const toggle = document.getElementById("navToggle");
toggle.addEventListener("click", () => {
  const nav = document.getElementById("mainNav");
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
