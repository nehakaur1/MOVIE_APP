import { Link } from "react-router-dom";

function MovieCard({ movie, addToWatchlist }) {
  return (
    <div className="movie-card">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />
      <h3>{movie.title}</h3>
      <p>⭐ {movie.vote_average}</p>
      <div className="card-actions">
        <Link to={`/movie/${movie.id}`} className="details-btn">Details</Link>
        <button onClick={() => addToWatchlist(movie)}>+ Watchlist</button>
      </div>
    </div>
  );
}

export default MovieCard;
