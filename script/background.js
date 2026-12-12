const themeButton = document.querySelector(".theme-btn");
const body = document.querySelector("body");

let isNight = localStorage.getItem("background-theme") === "night";

function applyTheme() {
  if (isNight) {
    body.style.backgroundImage = 'url("./images/background-night.gif")';
  } else {
    body.style.backgroundImage = 'url("./images/background.gif")';
  }
}

applyTheme();

themeButton.addEventListener("click", () => {
  isNight = !isNight;
  localStorage.setItem("background-theme", isNight ? "night" : "day");
  applyTheme();
});
