const apiKey = '13290fa6'; // API key

const moviesContainer = document.getElementById('moviesContainer');



// taking the input from the search button  and taking it to the fetchMovie function
document.getElementById('searchBtn').addEventListener('click', () => {
  const title = document.getElementById('movieInput').value.trim();
  if (!title) {
    alert('Please enter a movie title');
    return;
  }
  fetchMovie(title);
});

function fetchMovie(title) {
  const url = `https://www.omdbapi.com/?apikey=${apiKey}&t=${encodeURIComponent(title)}`;

  fetch(url)
    .then(response => response.json()) // returning the movie.
    .then(data => {
      if(data.Response === "False") {
        alert('Movie not found!');
        return;
      }
      addMovieCard(data);
    })
    .catch(err => {
      console.error(err);
      alert('Error fetching data.');
    });
}

function addMovieCard(movie) {
  moviesContainer.innerHTML = "";

  if (movie.Poster && movie.Poster !== "N/A") {
    document.body.style.backgroundImage = `url('${movie.Poster}')`;
  } else {
    document.body.style.backgroundImage = '';
  }

  const card = document.createElement('div');
  card.className = 'movie-card';
  card.innerHTML = `
    <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/200x300?text=No+Image'}" alt="${movie.Title} Poster" />
    <h3>${movie.Title} (${movie.Year})</h3>
    <p><strong>Genre:</strong> ${movie.Genre}</p>
    <p><strong>IMDB Rating:</strong> ${movie.imdbRating}</p>
  `;
  moviesContainer.appendChild(card);
}


document.getElementById('emailForm').addEventListener('submit', async (event) => {
  event.preventDefault();

  const email = document.getElementById('email').value;
  const responseDiv = document.getElementById('response');

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const result = await response.json();
    responseDiv.textContent = 'Email sent successfully! (mock)';
  } catch (error) {
    responseDiv.textContent = `Failed to send email: ${error.message}`;
  }
});
