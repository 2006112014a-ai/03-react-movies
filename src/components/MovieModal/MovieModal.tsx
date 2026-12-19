import styles from "./MovieModal.module.css";
import type { Movie } from "../../types/movie";

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
}

export function MovieModal({ movie, onClose }: MovieModalProps) {
  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(event) => event.stopPropagation()}
      >
        <button className={styles.closeButton} type="button" onClick={onClose}>
          &times;
        </button>

        <h2 className={styles.title}>{movie.title}</h2>

        <p>Release date: {movie.release_date || "Unknown"}</p>

        <p>Rating: {movie.vote_average.toFixed(1)}</p>

        <p className={styles.overview}>
          {movie.overview || "No description available."}
        </p>
      </div>
    </div>
  );
}
