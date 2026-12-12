const themeButton = document.querySelector(".theme-btn");
const body = document.querySelector("body");
let isNight = false;
themeButton.addEventListener("click", () => {
  isNight = !isNight;

  if (isNight) {
    body.style.backgroundImage = 'url("./images/background-night.gif")';
  } else {
    body.style.backgroundImage = 'url("./images/background.gif")';
  }
});
