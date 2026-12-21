let cart = JSON.parse(localStorage.getItem("cart")) || [];

function online() {
  document.getElementById("add").textContent =
    "Choose your food below, add it to the cart, and press Buy.";

  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name, price) {
  const found = cart.find(function (item) {
    return item.name === name;
  });

  if (found) {
    found.qty += 1;
  } else {
    cart.push({ name: name, price: price, qty: 1 });
  }

  saveCart();
  renderCart();
}

function changeQty(name, change) {
  const item = cart.find(function (i) {
    return i.name === name;
  });
  if (!item) return;

  item.qty += change;

  if (item.qty <= 0) {
    cart = cart.filter(function (i) {
      return i.name !== name;
    });
  }

  saveCart();
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cart");
  list.textContent = "";

  if (cart.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "Your cart is empty.";
    list.appendChild(empty);
  }

  cart.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent =
      item.name + " x" + item.qty + " - ₹" + item.price * item.qty + " ";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "-";
    minus.onclick = function () {
      changeQty(item.name, -1);
    };

    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.onclick = function () {
      changeQty(item.name, 1);
    };

    li.appendChild(minus);
    li.appendChild(plus);
    list.appendChild(li);
  });

  const total = cart.reduce(function (sum, item) {
    return sum + item.price * item.qty;
  }, 0);

  document.getElementById("total").textContent = total;
}

function buy() {
  const result = document.getElementById("result");
  const address = document.getElementById("address").value.trim();

  if (cart.length === 0) {
    result.textContent = "Your cart is empty. Please add some food first.";
    return;
  }

  if (address === "") {
    result.textContent = "Please enter your delivery address.";
    return;
  }

  result.textContent = "Order placed! It will be delivered in 30 minutes.";

  cart = [];
  saveCart();
  renderCart();
  document.getElementById("address").value = "";
}

renderCart();