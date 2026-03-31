// КОРЗИНА
let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();
}

function updateCart() {
  document.getElementById("cart-count").innerText = cart.length;

  let list = document.getElementById("cart-items");
  list.innerHTML = "";

  let total = 0;

  cart.forEach(item => {
    let li = document.createElement("li");
    li.innerText = item.name + " - " + item.price + "₽";
    list.appendChild(li);
    total += item.price;
  });

  document.getElementById("total").innerText = "Итого: " + total + "₽";
}

document.querySelector(".cart").onclick = () => {
  document.getElementById("cartModal").style.display = "block";
};

function closeCart() {
  document.getElementById("cartModal").style.display = "none";
}

// АНИМАЦИЯ
window.addEventListener("load", () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("show");
    }, index * 200);
  });
});

// ЛИЧНЫЙ КАБИНЕТ
function register() {
  let login = document.getElementById("login").value;
  let password = document.getElementById("password").value;

  localStorage.setItem("user", JSON.stringify({ login, password }));
  alert("Зарегистрирован!");
}

function loginUser() {
  let login = document.getElementById("login").value;
  let password = document.getElementById("password").value;

  let user = JSON.parse(localStorage.getItem("user"));

  if (user && user.login === login && user.password === password) {
    document.getElementById("user-info").innerText = "Привет, " + login;

    // админ режим
    if (login === "admin" && password === "1234") {
      alert("Админ режим включен");
    }

  } else {
    alert("Ошибка входа");
  }
}