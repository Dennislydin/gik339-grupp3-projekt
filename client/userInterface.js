class UserInterface {
  // LibraryPage
  static newMovie(movie) {
    const li = document.createElement("li");
    const h4Title = document.createElement("h4");
    const pGenre = document.createElement("p");
    const pDescription = document.createElement("p");
    const pRating = document.createElement("p");
    const pId = document.createElement("p");

    h4Title.innerHTML = movie.title;
    pGenre.innerHTML = movie.genre;
    pDescription.innerHTML = movie.description;
    pRating.innerHTML = movie.rating;
    pId.innerHTML = movie.id;

    if (movie.rating > 3) {
      pRating.style.color = "green";
    }

    li.append(h4Title, pGenre, pDescription, pRating, pId); //?
    const ul = document.getElementById("movieList");
    ul.appendChild(li);
  }

  static renderMovies(movies) {
    movies.forEach((movie) => {
      UserInterface.newMovie(movie);
    });
  }
  static clearElement(elementId) {
    document.getElementById(elementId).innerHTML = "";
  }
}
