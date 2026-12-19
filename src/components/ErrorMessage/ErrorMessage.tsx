import styles from "./ErrorMessage.module.css";

export function ErrorMessage() {
  return (
    <p className={styles.error}>Something went wrong. Please try again.</p>
  );
}
