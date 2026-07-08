import type { Movie } from "./types";
import MovieCard from "./components/MovieCard";
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchItem, setSearchItem] = useState("");

  useEffect(() => {
    async function fetchMovies() {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/popular?api_key=${import.meta.env.VITE_TMDB_API_KEY}&page=1`,
        );
        if (!response.ok) throw new Error("Failed to fetch movies");
        const data = await response.json();
        setMovies(data.results);
        setLoading(false);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Something went wrong");
        }
        setLoading(false);
      }
    }
    fetchMovies();
  }, []);

  if (isLoading) return <p>Movies Loading...</p>;
  if (error) return <p>{error}</p>;
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchItem.toLowerCase()),
  );

  return (
    <>
      <form>
        <input
          value={searchItem}
          onChange={(event) => setSearchItem(event.target.value)}
          type="text"
        />
      </form>
      {filteredMovies.length === 0 && searchItem != "" && (
        <p>No movies found for "{searchItem}"</p>
      )}
      <h1>Movie App</h1>
      <ul>
        {filteredMovies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </ul>
    </>
  );
}

export default App;
