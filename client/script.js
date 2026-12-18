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

addEventListener('popstate', switchPage);

switchPage();

// LibraryPage

function newMovie(movie) {
  const li = document.createElement('li');
  const h4Title = document.createElement('h4');
  const pGenre = document.createElement('p');
  const pDescription = document.createElement('p');
  const pRating = document.createElement('p');
  const pId = document.createElement('p');

  h4Title.innerHTML = movie.title;
  pGenre.innerHTML = movie.genre;
  pDescription.innerHTML = movie.description;
  pRating.innerHTML = movie.rating;
  pId.innerHTML = movie.id;

  if (movie.rating > 3) {
    pRating.style.color = 'green';
  }

  li.append(h4Title, pGenre, pDescription, pRating, pId); //?
  const ul = document.getElementById('movieList');
  ul.appendChild(li);
}