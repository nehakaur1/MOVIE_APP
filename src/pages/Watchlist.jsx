import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard";

function Watchlist() {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    //localstorage
    const saved = JSON.parse(localStorage.getItem("watchlist")) || [];
    setWatchlist(saved);
  }, []);

  const removeFromWatchlist = (id) => {
    const updated = watchlist.filter((m) => m.id !== id);
    setWatchlist(updated);
    localStorage.setItem("watchlist", JSON.stringify(updated));
  };

  return (
    <>
      <h2 className="WatchingList">🎬 My Watchlist</h2>
      <div className="container">
        {watchlist.length > 0 ? (
          <div className="movie-grid">
            {watchlist.map((movie) => (
              <div key={movie.id} className="movie-card">
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
                <h3>{movie.title}</h3>
                <button onClick={() => removeFromWatchlist(movie.id)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-watchlist">
            <p>✨ Your watchlist is empty ✨</p>
            <span>Add movies from Home to see them here.</span>
            <Link to="/" className="browse-btn">Browse Movies</Link>
          </div>
        )}
      </div>
    </>
  );
}

export default Watchlist;
