import styles from "./card.module.css";

export default function Card() {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <img
          className={styles.image}
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=85"
          alt="An elegant banquet hall prepared for a special celebration"
        />
        <span className={styles.badge}>Featured venue</span>
      </div>

      <div className={styles.content}>
        <p className={styles.location}>Bangkok · Riverside</p>
        <h2 className={styles.title}>The Glasshouse</h2>
        <p className={styles.description}>
          A light-filled riverside retreat where elegant interiors, thoughtful
          service, and city views make every celebration feel extraordinary.
        </p>

        <div className={styles.details} aria-label="Venue details">
          <span>Up to 350 guests</span>
          <span aria-hidden="true">·</span>
          <span>Indoor &amp; outdoor</span>
        </div>
      </div>
    </article>
  );
}
