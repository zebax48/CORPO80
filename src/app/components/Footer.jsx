import styles from '../styles/Footer.module.css';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <Image src="/corpo-logo.jpg" alt="Logo CORPO" width={100} height={100} />
        <p>&copy; {new Date().getFullYear()} CORPO Medellín - Todos los derechos reservados</p>
      </div>
    </footer>
  );
}