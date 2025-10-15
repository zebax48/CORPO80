import HeroSection from "./components/HeroSection";
import InfoSection from "./components/InfoSection";
import Link from "next/link";

export const metadata = {
  title: "CORPO Medellín",
  description: "Corporación de comerciantes de la 80 en Medellín",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <div style={{ display: "flex", justifyContent: "center", margin: "24px 0" }}>
        <Link
          href="/directorio"
          style={{
            background: "#111827",
            color: "white",
            padding: "12px 20px",
            borderRadius: 8,
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Ver directorio de comercios
        </Link>
      </div>
      <InfoSection />
    </>
  );
}
