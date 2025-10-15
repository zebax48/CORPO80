import Link from "next/link";
import comercios from "../../../../data/comercios.json";
import { notFound } from "next/navigation";
import styles from "../../styles/Directorio.module.css";

export default function ComercioDetalle({ params }) {
  const { id } = params;
  const comercio = comercios.find((c) => c.id === id);

  if (!comercio) return notFound();

  return (
    <div className={styles.container}>
      <Link href="/directorio" className={styles.backLink}>
        ← Volver al directorio
      </Link>
      <div className={styles.detailGrid}>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={comercio.imagenUrl} alt={comercio.nombre} className={styles.detailImage} />
        </div>
        <div>
          <h1 className={styles.detailTitle}>{comercio.nombre}</h1>
          <p className={styles.muted}>
            {comercio.categoria} • {comercio.subcategoria}
          </p>
          <div className={styles.detailList}>
            <p><strong>Representante Legal:</strong> {comercio.representanteLegal}</p>
            <p><strong>Administrador:</strong> {comercio.administrador}</p>
            <p><strong>Dirección:</strong> {comercio.direccion}</p>
            <p><strong>Contacto:</strong> {comercio.contacto}</p>
            <p><strong>Comuna:</strong> {comercio.comuna}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
