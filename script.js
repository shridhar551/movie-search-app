const API_KEY = "YOUR_OMDB_API_KEY";

async function searchMovie() {
  const movie = document.getElementById("movieInput").value;
  if (!movie) return;

  const response = await fetch(`https://www.omdbapi.com/?s=${movie}&apikey=${API_KEY}`);
  const data = await response.json();

  const moviesDiv = document.getElementById("movies");
  moviesDiv.innerHTML = "";

  if (data.Response === "False") {
    moviesDiv.innerHTML = "<h2>No movies found</h2>";
    return;
  }

  data.Search.forEach(movie => {
    moviesDiv.innerHTML += `
      <div class="movie-card">
        <img src="${movie.Poster}" alt="${movie.Title}">
        <h3>${movie.Title}</h3>
        <p>${movie.Year}</p>
      </div>`;
  });
}
