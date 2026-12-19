import { useState } from "react";
import { Toaster, toast } from "sonner";
import type { Movie } from "../../types/movie";
import { fetchMovies } from "../../services/movieService";
import { SearchBar } from "../SearchBar/SearchBar";
import { Loader } from "../Loader/Loader";
import { MovieGrid } from "../MovieGrid/MovieGrid";
import { MovieModal } from "../MovieModal/MovieModal";
import styles from "./App.module.css";

export function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  async function searchMovies(query: string) {
    setMovies([]);
    setIsError(false);
    setIsLoading(true);

    try {
      const results = await fetchMovies(query);
      setMovies(results);

      if (results.length === 0) {
        toast.error("No movies found for your request.");
      }
    } catch {
      setIsError(true);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  function selectMovie(movie: Movie) {
    setSelectedMovie(movie);
  }

  function closeModal() {
    setSelectedMovie(null);
  }

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={searchMovies} />

      <main className={styles.container}>
        {isLoading && <Loader />}

        {isError && (
          <p className={styles.error}>
            Something went wrong. Please try again.
          </p>
        )}

        {!isLoading && !isError && movies.length > 0 && (
          <MovieGrid movies={movies} onSelect={selectMovie} />
        )}
      </main>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={closeModal} />
      )}

      <Toaster />
    </div>
  );
}
