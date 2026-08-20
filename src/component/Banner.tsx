import styles from "./banner.module.css";

export default function Banner() {
  return (
    <section className={styles.banner} aria-labelledby="banner-title">
      <img
        className={styles.image}
        src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=2000&q=85"
        alt="A lively outdoor event beneath colorful stage lights"
      />
      <div className={styles.shade} aria-hidden="true" />

      <div className={styles.content}>
        <p className={styles.eyebrow}>Venue Explorer</p>
        <h1 id="banner-title" className={styles.title}>
          where every event finds its venue
        </h1>
        <p className={styles.description}>
          From intimate celebrations to unforgettable gatherings, discover
          distinctive spaces and trusted venue partners for every occasion.
        </p>
      </div>
    </section>
  );
}
