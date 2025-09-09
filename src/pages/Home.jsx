import { useState, useEffect } from "react";
import axios from "axios";
import MovieCard from "../components/MovieCard";

function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const API_KEY = "721624f60c8f565a3304618ef7906ecf";

  // Fetch movies
  const fetchMovies = async (searchTerm = "", pageNum = 1) => {
    setLoading(true);
    const url = searchTerm
      ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${searchTerm}&page=${pageNum}`
      : `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${pageNum}`;

    try {
      const res = await axios.get(url);
      if (pageNum === 1) {
        setMovies(res.data.results); // first page or new search
      } else {
        setMovies((prev) => [...prev, ...res.data.results]); // append for scroll
      }
    } catch (err) {
      console.error("Error fetching movies:", err);
    }
    setLoading(false);
  };

  // Initial fetch
  useEffect(() => {
    fetchMovies();
    // eslint-disable-next-line
  }, []);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 100 >=
        document.documentElement.scrollHeight
      ) {
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch next page when page state changes
  useEffect(() => {
    if (page > 1) fetchMovies(query, page);
    // eslint-disable-next-line
  }, [page]);

  // Add movie to watchlist
  const addToWatchlist = (movie) => {
    let saved = JSON.parse(localStorage.getItem("watchlist")) || [];
    if (!saved.find((m) => m.id === movie.id)) {
      saved.push(movie);
      localStorage.setItem("watchlist", JSON.stringify(saved));
      alert(`${movie.title} added to Watchlist`);
    }
  };

  return (
    <div className="container">
      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          onClick={() => {
            setPage(1); // reset to first page for new search
            fetchMovies(query, 1);
          }}
        >
          Search
        </button>
      </div>

      {/* Movie Grid */}
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            addToWatchlist={addToWatchlist}
          />
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <p style={{ textAlign: "center", margin: "20px", color: "#f39c12" }}>
          Loading...
        </p>
      )}
    </div>
  );
}

export default Home;
