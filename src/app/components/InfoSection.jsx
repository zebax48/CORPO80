import styles from '../styles/InfoSection.module.css';
import Image from 'next/image';

export default function InfoSection() {
  return (
    <section className={styles.info} id="nosotros">
      <div className={`${styles.card} fadeIn`}>
        <Image src="/comercio1.webp" alt="Historia" width={400} height={250} className={styles.image} />
        <h2>Nuestra Historia</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vehicula, magna a tempus ultrices, sem lorem pharetra mi.</p>
      </div>
      <div className={`${styles.card} fadeIn`}>
        <Image src="/comercio2.jpeg" alt="Objetivos" width={400} height={250} className={styles.image} />
        <h2>Objetivos</h2>
        <p>Fomentar la unidad entre los comerciantes, apoyar el crecimiento económico y contribuir al bienestar de nuestra comunidad.</p>
      </div>
      <div className={`${styles.card} fadeIn`}>
        <Image src="/hero.jpeg" alt="Ubicación" width={400} height={250} className={styles.image} />
        <h2>Ubicación</h2>
        <p>Estamos ubicados en la ciudad de Medellín, Antioquia, una zona en constante crecimiento y desarrollo comercial.</p>
      </div>
    </section>
  );
}