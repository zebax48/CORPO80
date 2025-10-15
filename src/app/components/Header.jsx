import styles from '../styles/Header.module.css';
import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className={`${styles.header} slideDown`}>
      <div className={styles.logoContainer}>
        <Image src="/corpoh-logo.png" alt="Logo CORPO" width={250} height={150} />
      </div>
      <nav className={styles.nav}>
        <Link href="/">Inicio</Link>
        <Link href="/#nosotros">Nosotros</Link>
        <Link href="/directorio">Comercios</Link>
        <Link href="/#contacto">Contacto</Link>
      </nav>
    </header>
  );
}