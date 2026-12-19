import type { Movie } from "@/types/movie";
import { MovieCard } from "@/components/MovieCard/MovieCard";
import styles from "./MovieGrid.module.css";

type MovieGridProps = {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
};

export function MovieGrid({ movies, onSelect }: MovieGridProps) {
  return (
    <ul className={styles.grid}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onSelect={onSelect} />
      ))}
    </ul>
  );
}
