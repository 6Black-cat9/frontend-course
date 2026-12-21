const themeButton = document.querySelector(".theme-btn");
const body = document.querySelector("body");
const seasonInfo = document.querySelector(".season-info");
const mainContent = document.querySelector(".main-content");
let isNight = localStorage.getItem("background-theme") === "night";

function applyTheme() {
  if (isNight) {
    body.style.backgroundImage = 'url("./images/background-night.gif")';
    seasonInfo?.classList.remove("bg-orange-400");
    seasonInfo?.classList.add("bg-slate-900");
    mainContent?.classList.remove("bg-orange-400");
    mainContent?.classList.add("bg-slate-900");
  } else {
    body.style.backgroundImage = 'url("./images/background.gif")';
    seasonInfo?.classList.remove("bg-slate-900");
    seasonInfo?.classList.add("bg-orange-400");
    mainContent?.classList.remove("bg-slate-900");
    mainContent?.classList.add("bg-orange-400");
  }
}

applyTheme();

themeButton.addEventListener("click", () => {
  isNight = !isNight;
  localStorage.setItem("background-theme", isNight ? "night" : "day");
  applyTheme();
});
