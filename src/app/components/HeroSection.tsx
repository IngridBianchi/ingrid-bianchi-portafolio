import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import { AnimatedCanvas } from "./AnimatedCanvas";
import { useLang } from "./LanguageContext";
import { useIsMobile } from "./ResponsiveHero";

const fotoDePerfil = new URL("../../imports/fotodeperfil.png", import.meta.url).href;
const cvEs = new URL("../../imports/IngridBianchi-es.pdf", import.meta.url).href;
const cvEn = new URL("../../imports/IngridBianchi-en.pdf", import.meta.url).href;

export function HeroSection() {
  const { lang, t } = useLang();
  const isMobile = useIsMobile();
  const cvHref = lang === "es" ? cvEs : cvEn;
  const cvDownloadName = lang === "es" ? "cv-es.pdf" : "cv-en.pdf";

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: "90vh",
        paddingTop: 120,
        paddingBottom: 120,
        background: "#0D0F14",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid lines background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          pointerEvents: "none",
        }}
      />

      <div
        className="mx-auto relative"
        style={{
          maxWidth: 1280,
          padding: "0 32px",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "7fr 5fr",
          gap: 48,
          alignItems: "center",
        }}
      >
        {/* LEFT — Text content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              style={{
                fontFamily: "'Fira Code', monospace",
                fontSize: 13,
                color: "#3B82F6",
                letterSpacing: "0.1em",
                marginBottom: 20,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 1,
                  background: "#3B82F6",
                  display: "inline-block",
                }}
              />
              {t("Full Stack Developer & UX Designer", "Full Stack Developer & UX Designer")}
            </div>

            <h1
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(40px, 5vw, 64px)",
                lineHeight: "110%",
                letterSpacing: "-0.01em",
                color: "#E6EAF2",
                maxWidth: 650,
                marginBottom: 24,
              }}
            >
              {t(
                "Arquitectura Escalable con Mentalidad de Producto.",
                "Scalable Architecture with a Product Mindset."
              )}
            </h1>

            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 20,
                color: "rgba(230,234,242,0.8)",
                lineHeight: "160%",
                maxWidth: 560,
                marginBottom: 40,
                letterSpacing: "-0.01em",
              }}
            >
              {t(
                "Mi nombre es Ingrid Bianchi, Full Stack Developer & UX Designer especializada en microservicios, sistemas distribuidos y experiencias de alta fidelidad.",
                "My name is Ingrid Bianchi, Full Stack Developer & UX Designer specialized in microservices, distributed systems, and high-fidelity experiences."
              )}
            </p>

            {/* CTA Buttons */}
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button
                onClick={scrollToProjects}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: 15,
                  height: 48,
                  paddingLeft: 32,
                  paddingRight: 32,
                  borderRadius: 12,
                  background: "#3B82F6",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  letterSpacing: "-0.01em",
                  transition: "background 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "#2563EB";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 24px rgba(59,130,246,0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "#3B82F6";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
                }}
              >
                {t("Ver Proyectos", "View Projects")}
                <ArrowRight size={16} />
              </button>

              <a
                href={cvHref}
                download={cvDownloadName}
                target={isMobile ? "_blank" : undefined}
                rel={isMobile ? "noopener noreferrer" : undefined}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: 15,
                  height: 48,
                  paddingLeft: 32,
                  paddingRight: 32,
                  borderRadius: 12,
                  background: "transparent",
                  color: "#E6EAF2",
                  border: "1px solid rgba(230,234,242,0.15)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  letterSpacing: "-0.01em",
                  textDecoration: "none",
                  transition: "border-color 0.2s, color 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "#8B5CF6";
                  (e.currentTarget as HTMLAnchorElement).style.color = "#8B5CF6";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(230,234,242,0.15)";
                  (e.currentTarget as HTMLAnchorElement).style.color = "#E6EAF2";
                }}
              >
                <Download size={16} />
                {t("Descargar CV", "Download CV")}
              </a>
            </div>

            {/* Availability badge */}
            <div
              style={{
                marginTop: 40,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "'Fira Code', monospace",
                fontSize: 12,
                color: "#9BA3B4",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#22C55E",
                  boxShadow: "0 0 6px #22C55E",
                  display: "inline-block",
                  animation: "pulse 2s infinite",
                }}
              />
              {t("Disponible para proyectos", "Available for projects")}
            </div>
          </motion.div>
        </div>

        {/* RIGHT — Animated canvas */}
        {!isMobile && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          style={{
            height: 420,
            borderRadius: 24,
            overflow: "hidden",
            background: "#151922",
            border: "1px solid rgba(59,130,246,0.12)",
            boxShadow: "0 0 80px rgba(59,130,246,0.06)",
            position: "relative",
          }}
        >
          <AnimatedCanvas />
          <img
            src={fotoDePerfil}
            alt="Foto de perfil"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "center bottom",
              pointerEvents: "none",
              WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
              zIndex: 1,
            }}
          />
          {/* Overlay label */}
          <div
            style={{
              position: "absolute",
              bottom: 20,
              left: 20,
              fontFamily: "'Fira Code', monospace",
              fontSize: 11,
              color: "rgba(229, 234, 243, 0.6)",
              letterSpacing: "0.08em",
              zIndex: 2,
            }}
          >
            {t("// Ingrid · Bianchi", "// Ingrid · Bianchi")}
          </div>
        </motion.div>
        )}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            width: 1,
            height: 48,
            background: "linear-gradient(to bottom, transparent, rgba(59,130,246,0.5))",
            animation: "scrollLine 2s infinite",
          }}
        />
      </motion.div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes scrollLine {
          0% { opacity: 0; transform: scaleY(0); transform-origin: top; }
          50% { opacity: 1; transform: scaleY(1); transform-origin: top; }
          100% { opacity: 0; transform: scaleY(1); transform-origin: bottom; }
        }
      `}</style>
    </section>
  );
}