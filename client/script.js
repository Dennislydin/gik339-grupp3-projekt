const locationInfo = location;
const urlParams = new URLSearchParams(locationInfo.search);
const url = new URL(location.href);

console.log("Location:", location);
console.log("URL Params:", urlParams);

const navButtons = document.querySelectorAll(".navBtn");
const pages = document.querySelectorAll(".page");

let currentPage = "homePage";
console.log(currentPage);

navButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    changeUrl(e.target.getAttribute("param"));
  });
});

if ("navigation" in window) {
  navigation.addEventListener("navigate", switchPage);
}

function changeUrl(param) {
  console.log(param);
  url.searchParams.set("page", param);
  history.pushState({}, "", url);
}

function switchPage() {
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
