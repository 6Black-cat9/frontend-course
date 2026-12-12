const form = document.querySelector("#auth-form");
const loginInput = document.querySelector("#login");
const passwordInput = document.querySelector("#password");
const message = document.querySelector("#auth-message");
const passwordButton = document.querySelector("#password-button");
const themeButton = document.querySelector(".theme-btn");
const body = document.querySelector("body");
let isNight = false;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const login = loginInput.value.trim();
  const password = passwordInput.value;

  if (!login || !password) {
    message.textContent = "Введите логин и пароль.";
    return;
  }

  if (login === "admin" && password === "24526") {
    window.location.href = "./main.html";
    return;
  }

  message.textContent = "Неверный логин или пароль.";
});
passwordButton.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
  } else {
    passwordInput.type = "password";
  }
});
themeButton.addEventListener("click", () => {
  isNight = !isNight;

  if (isNight) {
    body.style.backgroundImage = 'url("./images/background-night.gif")';
  } else {
    body.style.backgroundImage = 'url("./images/background.gif")';
  }
});
