const locationInfo = location;
const url = new URL(location.href);

const navButtons = document.querySelectorAll(".navBtn");
const pages = document.querySelectorAll(".page");

let currentPage = "homePage";
console.log(currentPage);

navButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    changeUrl(e.target.getAttribute("param"));
    switchPage();
  });
});
navButtons[1].addEventListener("click", () => {
  UserInterface.clearElement(document.getElementById("movieList").id);
  CRUD.getData().then(UserInterface.renderMovies);
});

function changeUrl(param) {
  console.log(param);
  url.searchParams.set("page", param);
  history.pushState({}, "", url);
}

function switchPage() {
  const urlParams = new URLSearchParams(locationInfo.search);
  if (urlParams.size > 0) {
    if (urlParams.has("page")) {
      currentPage = urlParams.get("page");
    }
  }
  pages.forEach((page) => {
    if (page.id !== currentPage) {
      page.classList.add("hidden");
    } else {
      page.classList.remove("hidden");
    }
  });
}

addEventListener("popstate", switchPage);

switchPage();
