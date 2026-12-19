import styles from "./ErrorMessage.module.css";

export function ErrorMessage() {
  return <p className={styles.text}>Something went wrong. Please try again.</p>;
}
