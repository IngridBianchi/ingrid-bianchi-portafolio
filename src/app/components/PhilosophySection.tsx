import { motion } from "motion/react";
import { useLang } from "./LanguageContext";
import { useIsMobile } from "./ResponsiveHero";

const principles = [
  {
    icon: "⬡",
    titleEs: "Escalabilidad",
    titleEn: "Scalability",
    descEs: "Sistemas diseñados para crecer sin fricciones, desde prototipo hasta producción masiva.",
    descEn: "Systems designed to grow without friction, from prototype to massive production.",
    accent: "#3B82F6",
  },
  {
    icon: "◈",
    titleEs: "Mantenibilidad",
    titleEn: "Maintainability",
    descEs: "Código limpio, modular y documentado que otro equipo puede entender el día uno.",
    descEn: "Clean, modular, documented code that another team can understand on day one.",
    accent: "#8B5CF6",
  },
  {
    icon: "◎",
    titleEs: "Experiencia humana",
    titleEn: "Human experience",
    descEs: "La tecnología existe para servir a personas. El UX no es decoración, es arquitectura.",
    descEn: "Technology exists to serve people. UX is not decoration, it's architecture.",
    accent: "#3B82F6",
  },
  {
    icon: "◆",
    titleEs: "Impacto de negocio",
    titleEn: "Business impact",
    descEs: "Cada decisión técnica tiene un vector de impacto. Diseño con esa responsabilidad.",
    descEn: "Every technical decision has an impact vector. I design with that responsibility.",
    accent: "#8B5CF6",
  },
];

export function PhilosophySection() {
  const { t } = useLang();
  const isMobile = useIsMobile();

  return (
    <section
      id="philosophy"
      style={{
        background: "#0D0F14",
        paddingTop: 120,
        paddingBottom: 120,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 300,
          background: "radial-gradient(ellipse at center, rgba(59,130,246,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: "0 32px",
          textAlign: "center",
        }}
      >
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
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
              justifyContent: "center",
              gap: 8,
            }}
          >
            <span style={{ width: 28, height: 1, background: "#3B82F6", display: "inline-block" }} />
            {t("Principios", "Principles")}
            <span style={{ width: 28, height: 1, background: "#3B82F6", display: "inline-block" }} />
          </div>

          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(24px, 3vw, 38px)",
              color: "#E6EAF2",
              letterSpacing: "-0.01em",
              marginBottom: 16,
              lineHeight: "115%",
            }}
          >
            {t("Filosofía de Trabajo", "Work Philosophy")}
          </h2>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 20,
              color: "rgba(230,234,242,0.6)",
              lineHeight: "150%",
              maxWidth: 640,
              margin: "0 auto 64px",
            }}
          >
            {t(
              "Diseño sistemas pensando en quienes los construyen, quienes los usan y en el negocio que los sostiene.",
              "I design systems thinking about those who build them, those who use them, and the business that sustains them."
            )}
          </p>
        </motion.div>

        {/* Principles grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: 24,
            textAlign: "left",
          }}
        >
          {principles.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              style={{
                background: "#151922",
                border: "1px solid rgba(230,234,242,0.06)",
                borderRadius: 16,
                padding: "28px 28px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                transition: "border-color 0.3s, transform 0.3s",
                cursor: "default",
              }}
              whileHover={{
                y: -4,
                borderColor: p.accent + "40",
              }}
            >
              <span
                style={{
                  fontSize: 24,
                  color: p.accent,
                  fontFamily: "monospace",
                }}
              >
                {p.icon}
              </span>
              <h4
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: 20,
                  color: "#E6EAF2",
                  letterSpacing: "-0.01em",
                }}
              >
                {t(p.titleEs, p.titleEn)}
              </h4>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 15,
                  color: "#9BA3B4",
                  lineHeight: "160%",
                }}
              >
                {t(p.descEs, p.descEn)}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          style={{
            marginTop: 64,
            fontFamily: "'Inter', sans-serif",
            fontSize: 22,
            color: "rgba(230,234,242,0.5)",
            lineHeight: "150%",
            fontStyle: "italic",
            borderLeft: "2px solid #3B82F640",
            paddingLeft: 24,
            textAlign: "left",
          }}
        >
          {t(
            '"Cerrando la brecha entre arquitectura técnica y experiencia humana."',
            '"Bridging the gap between technical architecture and human experience."'
          )}
        </motion.blockquote>
      </div>
    </section>
  );
}