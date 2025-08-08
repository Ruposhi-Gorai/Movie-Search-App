// Movie Search App using TMDb API
// API key is already included in the API_URL below
const API_KEY = "04c35731a5ee918f014970082a0088b1";
const API_URL = "https://api.themoviedb.org/3/search/movie";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resultsDiv = document.getElementById("results");

searchBtn.addEventListener("click", searchMovies);
searchInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") searchMovies();
});

// Show popular movies on page load
window.addEventListener("DOMContentLoaded", fetchPopularMovies);

function fetchPopularMovies() {
  resultsDiv.innerHTML = "<p>Loading popular movies...</p>";
  fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.results && data.results.length > 0) {
        displayMovies(data.results);
      } else {
        resultsDiv.innerHTML = "<p>No popular movies found.</p>";
      }
    })
    .catch(() => {
      resultsDiv.innerHTML = "<p>Something went wrong. Please try again.</p>";
    });
}

function searchMovies() {
  const query = searchInput.value.trim();
  if (!query) {
    resultsDiv.innerHTML = "<p>Please enter a movie name.</p>";
    return;
  }
  resultsDiv.innerHTML = "<p>Loading...</p>";
  fetch(`${API_URL}?api_key=${API_KEY}&query=${encodeURIComponent(query)}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.results && data.results.length > 0) {
        displayMovies(data.results);
      } else {
        resultsDiv.innerHTML = `<p>No results found for "${query}".</p>`;
      }
    })
    .catch(() => {
      resultsDiv.innerHTML = "<p>Something went wrong. Please try again.</p>";
    });
}

function displayMovies(movies) {
  resultsDiv.innerHTML = "";
  movies.forEach((movie) => {
    const movieEl = document.createElement("div");
    movieEl.className = "movie";
    movieEl.innerHTML = `
      <img src="${
        movie.poster_path
          ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
          : "https://via.placeholder.com/100x150?text=No+Image"
      }" alt="${movie.title}">
      <div class="movie-info">
        <h2 class="movie-title">${movie.title}</h2>
        <div class="movie-year">${
          movie.release_date ? movie.release_date.substring(0, 4) : "N/A"
        }</div>
        <div class="movie-plot">${
          movie.overview || "No description available."
        }</div>
      </div>
    `;
    resultsDiv.appendChild(movieEl);
  });
}
