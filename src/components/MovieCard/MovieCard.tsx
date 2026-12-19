import type { Movie } from "@/types/movie";
import styles from "./MovieCard.module.css";

type MovieCardProps = {
  movie: Movie;
  onSelect: (movie: Movie) => void;
};

export function MovieCard({ movie, onSelect }: MovieCardProps) {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <li>
      <button
        className={styles.card}
        type="button"
        onClick={() => onSelect(movie)}
      >
        {imageUrl ? (
          <img className={styles.image} src={imageUrl} alt={movie.title} />
        ) : (
          <div className={styles.placeholder}>No poster</div>
        )}

        <h2 className={styles.title}>{movie.title}</h2>
      </button>
    </li>
  );
}
