import styles from '../styles/HeroSection.module.css';

export default function HeroSection() {

  return (
    <section className={styles.hero} id="home">
      <div className={styles.content}>
        <h1 className="fadeIn">Bienvenidos a <strong>CORPO80</strong></h1>
        <p className="fadeIn">Corporación de comerciantes de la 80, promoviendo el desarrollo y la innovación en Medellín.</p>
        <a
  href="https://forms.gle/9quKSXU6ipwhPyu17"
  target="_blank"
  rel="noopener noreferrer"
  className={`${styles.cta} fadeIn`}
>
  FORMULARIO
</a>
      </div>
    </section>
  );
}