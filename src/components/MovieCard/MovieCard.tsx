import type { Movie } from "../../types/movie";
import styles from "./MovieCard.module.css";

interface MovieCardProps {
  movie: Movie;
  onSelect: (movie: Movie) => void;
}

export function MovieCard({ movie, onSelect }: MovieCardProps) {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <li className={styles.card} onClick={() => onSelect(movie)}>
      {imageUrl ? (
        <img className={styles.image} src={imageUrl} alt={movie.title} />
      ) : (
        <div className={styles.placeholder}>No poster available</div>
      )}

      <h2 className={styles.title}>{movie.title}</h2>
    </li>
  );
}
