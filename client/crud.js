class CRUD {
  static async printMovies() {
    const response = await fetch("http://localhost:3000/movies");
    const movies = response.json();
    movies.forEach((movie) => {
      UserInterface.newMovie(movie);
    });
  }
}
