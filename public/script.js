const output = document.getElementById("output");

document.getElementById("allBtn").addEventListener("click", () => {
  fetch("/movies")
    .then(res => res.json())
    .then(data => displayMovies(data))
    .catch(() => showError());
});

document.getElementById("classicBtn").addEventListener("click", () => {
  fetch("/movies/classics")
    .then(res => res.json())
    .then(data => displayMovies(data))
    .catch(() => showError());
});

document.getElementById("genreBtn").addEventListener("click", () => {
  fetch("/movies/genres")
    .then(res => res.json())
    .then(data => displayGenres(data.genres))
    .catch(() => showError());
});


function displayMovies(movies) {
  output.innerHTML = "";
  movies.forEach(movie => {
    const div = document.createElement("div");
    div.className = "movie";

    div.innerHTML = `
      <h3>${movie.title} ${movie.isClassic ? '<span class="classic">Classic</span>' : ''}</h3>
      <p><strong>Genre:</strong> ${movie.genre}</p>
      <p><strong>Release Year:</strong> ${movie.releaseYear}</p>
      <p><strong>Director:</strong> ${movie.director}</p>
    `;

    output.appendChild(div);
  });
}


function displayGenres(genres) {
  output.innerHTML = "";
  genres.forEach(g => {
    const div = document.createElement("div");
    div.className = "genre";

    div.innerHTML = `
      <h3>${g.name}</h3>
      <p>Movies: ${g.movieCount}</p>
    `;

    output.appendChild(div);
  });
}

function showError() {
  output.innerHTML = "<p>Error loading data.</p>";
}
