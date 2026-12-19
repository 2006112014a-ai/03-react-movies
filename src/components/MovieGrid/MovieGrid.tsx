import type { Movie } from "@/types/movie";
import styles from "./MovieGrid.module.css";

type MovieGridProps = {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
};

export function MovieGrid({ movies, onSelect }: MovieGridProps) {
  return (
    <ul className={styles.grid}>
      {movies.map((movie) => {
        const imageUrl = movie.poster_path
          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
          : null;

        return (
          <li key={movie.id}>
            <button
              className={styles.card}
              type="button"
              onClick={() => onSelect(movie)}
            >
              {imageUrl ? (
                <img
                  className={styles.image}
                  src={imageUrl}
                  alt={movie.title}
                />
              ) : (
                <div className={styles.placeholder}>No poster</div>
              )}

              <h2 className={styles.title}>{movie.title}</h2>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
