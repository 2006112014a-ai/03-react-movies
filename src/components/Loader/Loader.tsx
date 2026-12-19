import styles from "./Loader.module.css";

export function Loader() {
  return (
    <div>
      <span className={styles.loader}></span>
      <p className={styles.text}>Loading movies, please wait...</p>
    </div>
  );
}
