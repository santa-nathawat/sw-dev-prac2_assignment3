import Banner from "../components/Banner";
import Card from "../components/Card";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <Banner />

      <section className={styles.featured} aria-labelledby="featured-title">
        <div className={styles.heading}>
          <div>
            <p className={styles.kicker}>Curated for you</p>
            <h2 id="featured-title" className={styles.title}>
              A place worth gathering
            </h2>
          </div>
          <p className={styles.intro}>
            Handpicked spaces with character, atmosphere, and everything you
            need to bring people together.
          </p>
        </div>

        <Card />
      </section>

      <p className={styles.credit}>Venue photography courtesy of Unsplash.</p>
    </main>
  );
}
