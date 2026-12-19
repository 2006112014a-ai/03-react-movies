import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import type { MouseEvent } from "react";

import type { Movie } from "@/types/movie";
import styles from "./MovieModal.module.css";

type MovieModalProps = {
  movie: Movie;
  onClose: () => void;
};

export function MovieModal({ movie, onClose }: MovieModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(event: MouseEvent<HTMLDivElement>) => event.stopPropagation()}
      >
        <button
          className={styles.closeButton}
          type="button"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        {movie.backdrop_path && (
          <img
            className={styles.image}
            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
            alt={movie.title}
          />
        )}

        <div className={styles.content}>
          <h2 className={styles.title}>{movie.title}</h2>

          <p>Release date: {movie.release_date || "Unknown"}</p>

          <p>Rating: {movie.vote_average.toFixed(1)}</p>

          <p className={styles.overview}>
            {movie.overview || "No description available."}
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
