class CRUD {
  static async getData() {
    const response = await fetch("http://localhost:3000/movies");
    const movies = response.json();

    return movies;
  }
}
