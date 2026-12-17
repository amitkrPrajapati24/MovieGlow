import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css";


function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSearched, setIsSearched] = useState(false);

  const loadPopularMovies = async () => {
    setLoading(true);
    try {
      const popularMovies = await getPopularMovies();
      setMovies(popularMovies);
      setError(null);
      setIsSearched(false);
    } catch (err) {
      console.error(err);
      setError("Failed to load movies...");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSearchQuery("");
    setIsSearched(false);
    loadPopularMovies();
  };

  useEffect(() => {
    let isMounted = true;

    getPopularMovies()
      .then((popularMovies) => {
        if (isMounted) {
          setMovies(popularMovies);
          setError(null);
        }
      })
      .catch((err) => {
        console.error(err);
        if (isMounted) {
          setError("Failed to load movies...");
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    const onReset = () => {
      setSearchQuery("");
      setIsSearched(false);
      setLoading(true);
      getPopularMovies()
        .then((popularMovies) => {
          if (isMounted) {
            setMovies(popularMovies);
            setError(null);
          }
        })
        .catch((err) => {
          console.error(err);
          if (isMounted) {
            setError("Failed to load movies...");
          }
        })
        .finally(() => {
          if (isMounted) {
            setLoading(false);
          }
        });
    };

    window.addEventListener("resetHome", onReset);

    return () => {
      isMounted = false;
      window.removeEventListener("resetHome", onReset);
    };
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      handleReset();
      return;
    }
    if (loading) return;

    setLoading(true);
    try {
      const searchResults = await searchMovies(searchQuery);
      setMovies(searchResults);
      setIsSearched(true);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to search movies...");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-wrapper">
          <input
            type="text"
            placeholder="Search for movies..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={handleReset}
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {isSearched && !loading && (
        <div className="search-status-bar">
          <span>Results for &ldquo;{searchQuery}&rdquo;</span>
          <button type="button" className="back-home-btn" onClick={handleReset}>
            ← Back to Popular Movies
          </button>
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : movies.length === 0 ? (
        <div className="no-movies" style={{ textAlign: "center", color: "#888", marginTop: "2rem" }}>
          No movies found.
        </div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      )}
    </div>
  );
}


export default Home;