"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import comercios from "../../../data/comercios.json";
import styles from "../styles/Directorio.module.css";

export default function DirectorioPage() {
  const [categoria, setCategoria] = useState("");
  const [subcategoria, setSubcategoria] = useState("");

  const categorias = useMemo(() => {
    const set = new Set(comercios.map((c) => c.categoria));
    return Array.from(set);
  }, []);

  const subcategorias = useMemo(() => {
    if (!categoria) return [];
    const set = new Set(
      comercios.filter((c) => c.categoria === categoria).map((c) => c.subcategoria)
    );
    return Array.from(set);
  }, [categoria]);

  const filtered = useMemo(() => {
    return comercios.filter((c) => {
      const okCat = categoria ? c.categoria === categoria : true;
      const okSub = subcategoria ? c.subcategoria === subcategoria : true;
      return okCat && okSub;
    });
  }, [categoria, subcategoria]);

  const handleCategoriaChange = (e) => {
    setCategoria(e.target.value);
    setSubcategoria("");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Directorio de Comercios</h1>

      <div className={styles.filters}>
        <label>
          Categoría:{" "}
          <select className={styles.select} value={categoria} onChange={handleCategoriaChange}>
            <option value="">Todas</option>
            {categorias.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label>
          Subcategoría:{" "}
          <select
            className={styles.select}
            value={subcategoria}
            onChange={(e) => setSubcategoria(e.target.value)}
            disabled={!categoria}
          >
            <option value="">Todas</option>
            {subcategorias.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={styles.grid}>
        {filtered.map((c) => (
          <Link key={c.id} href={`/directorio/${encodeURIComponent(c.id)}`} className={styles.card}>
            <div className={styles.imageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.imagenUrl} alt={c.nombre} className={styles.cardImage} loading="lazy" />
            </div>
            <div className={styles.cardFooter}>
              <h2 className={styles.cardTitle} style={{ color: '#111827', margin: 0 }}>{c.nombre || c.id}</h2>
              <p className={styles.muted} style={{ color: '#111827', margin: '4px 0 0' }}>
                {c.categoria} • {c.subcategoria}
              </p>
              <p className={styles.address} aria-label={`Dirección ${c.nombre}`} style={{ marginTop: 8 }}>{c.direccion}</p>
            </div>
          </Link>
        ))}
        {filtered.length === 0 && (
          <p className={styles.empty}>No se encontraron comercios con los filtros seleccionados.</p>
        )}
      </div>
    </div>
  );
}
