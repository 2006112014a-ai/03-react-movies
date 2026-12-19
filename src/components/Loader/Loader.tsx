import styles from "./Loader.module.css";

export function Loader() {
  return (
    <div className={styles.text}>
      <span className={styles.loader}></span>
      <p>Loading movies, please wait...</p>
    </div>
  );
}
