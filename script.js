// 🔥 Firebase config (replace later)
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDlyv76kOYDk_t9R-s07SsChO9zYLpiKKg",
  authDomain: "drunkenwok-foodtruck-41c5b.firebaseapp.com",
  projectId: "drunkenwok-foodtruck-41c5b",
  storageBucket: "drunkenwok-foodtruck-41c5b.firebasestorage.app",
  messagingSenderId: "1034653158336",
  appId: "1:1034653158336:web:c5b73808c63d54a8ab9625",
  measurementId: "G-L449FQDD5H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// 🥢 DrunkenWok Menu
const menu = [
  { id: 1, name: "Spring Rolls", price: 6, category: "Starters" },
  { id: 2, name: "Pad Thai Chicken", price: 12, category: "Entrees" },
  { id: 3, name: "Thai Basil Beef", price: 13, category: "Entrees" },
  { id: 4, name: "Pork Bao Buns", price: 9, category: "Bao Buns" },
  { id: 5, name: "Thai Iced Tea", price: 4, category: "Drinks" }
];

let cart = [];

function renderMenu() {
  const menuDiv = document.getElementById("menu");
  menu.forEach(item => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <h3>${item.name}</h3>
      <p>${item.category} — $${item.price}</p>
      <button onclick="addToCart(${item.id})">Add to Cart</button>
    `;
    menuDiv.appendChild(div);
  });
}

function addToCart(id) {
  const item = menu.find(i => i.id === id);
  cart.push(item);
  renderCart();
}

function renderCart() {
  const cartDiv = document.getElementById("cart");
  cartDiv.innerHTML = "";
  cart.forEach(item => {
    cartDiv.innerHTML += `<p>${item.name} - $${item.price}</p>`;
  });
}

export function placeOrder() {
  alert("Order placed successfully!");
  if (cart.length === 0) {
    window.placeOrder = placeOrder;
  }

  db.collection("orders").add({
    items: cart,
    status: "Pending",
    created: new Date()
  }).then(() => {
    alert("Order placed! 🍜🔥");
    cart = [];
    renderCart();
  });
}

renderMenu();
