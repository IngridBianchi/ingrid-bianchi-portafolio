import { motion } from "motion/react";
import { useState } from "react";
import { useLang } from "./LanguageContext";
import { useIsMobile } from "./ResponsiveHero";

interface BentoCardProps {
  title: string;
  accent: string;
  tagColor: string;
  tagLabel: string;
  description: string;
  chips: string[];
  minHeight: number;
  delay?: number;
}

function BentoCard({ title, accent, tagColor, tagLabel, description, chips, minHeight, delay = 0 }: BentoCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#1B2130" : "#151922",
        border: `1px solid ${hovered ? accent + "40" : "rgba(230,234,242,0.06)"}`,
        borderRadius: 20,
        padding: 32,
        minHeight,
        cursor: "default",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? `0 20px 60px ${accent}18` : "none",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow top border */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: hovered ? `linear-gradient(90deg, transparent, ${accent}, transparent)` : "transparent",
          transition: "background 0.3s",
        }}
      />

      {/* Tag */}
      <div
        style={{
          fontFamily: "'Fira Code', monospace",
          fontSize: 11,
          color: tagColor,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          fontWeight: 500,
        }}
      >
        [{tagLabel}]
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 700,
          fontSize: 26,
          color: "#E6EAF2",
          letterSpacing: "-0.01em",
          lineHeight: "115%",
        }}
      >
        {title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 15,
          color: "#9BA3B4",
          lineHeight: "160%",
          flex: 1,
        }}
      >
        {description}
      </p>

      {/* Chips */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {chips.map((chip) => (
          <span
            key={chip}
            style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: 12,
              color: hovered ? "#E6EAF2" : "#9BA3B4",
              background: hovered ? `${accent}18` : "rgba(230,234,242,0.05)",
              border: `1px solid ${hovered ? accent + "30" : "rgba(230,234,242,0.08)"}`,
              borderRadius: 6,
              padding: "4px 10px",
              transition: "all 0.3s",
            }}
          >
            {chip}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function TechStackSection() {
  const { t } = useLang();
  const isMobile = useIsMobile();

  return (
    <section
      id="stack"
      style={{
        background: "#0D0F14",
        paddingTop: 120,
        paddingBottom: 120,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 64 }}
        >
          <div
            style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: 13,
              color: "#3B82F6",
              letterSpacing: "0.1em",
              marginBottom: 12,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ width: 28, height: 1, background: "#3B82F6", display: "inline-block" }} />
            {t("Capacidades", "Capabilities")}
          </div>
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 3.5vw, 44px)",
              color: "#E6EAF2",
              letterSpacing: "-0.01em",
            }}
          >
            {t("Tech Stack Estratégico", "Strategic Tech Stack")}
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "7fr 5fr",
            gridTemplateRows: isMobile ? "auto" : "auto auto",
            gap: 24,
          }}
        >
          {/* Backend */}
          <div style={{ gridRow: isMobile ? "auto" : "1 / span 2" }}>
            <BentoCard
              title={t("Backend", "Backend")}
              accent="#3B82F6"
              tagColor="#3B82F6"
              tagLabel="Dev"
              description={t(
                "Diseño APIs robustas bajo DDD y Arquitectura Hexagonal. Sistemas resilientes que escalan sin perder coherencia de dominio.",
                "Designing robust APIs under DDD and Hexagonal Architecture. Resilient systems that scale without losing domain coherence."
              )}
              chips={["Node.js", "PHP", ".NET 8", "Python"]}
              minHeight={320}
              delay={0}
            />
          </div>

          {/* Frontend */}
          <div style={{ gridRow: isMobile ? "auto" : "1 / span 2" }}>
            <BentoCard
              title={t("Frontend", "Frontend")}
              accent="#3B82F6"
              tagColor="#3B82F6"
              tagLabel="Dev"
              description={t(
                "Diseño interfaces de usuario interactivas y responsivas. Experiencias que combinan estética y funcionalidad para maximizar la satisfacción del usuario.",
                "Designing interactive and responsive user interfaces. Experiences that combine aesthetics and functionality to maximize user satisfaction."
              )}
              chips={["React", "Vue", "Angular", "TypeScript", "Vite", "Tailwind CSS", "Bootstrap"]}
              minHeight={320}
              delay={0}
            />
          </div>

          {/* UX & Product */}
          <BentoCard
            title={t("UX & Product", "UX & Product")}
            accent="#8B5CF6"
            tagColor="#8B5CF6"
            tagLabel="Design"
            description={t(
              "Experiencias digitales que conectan arquitectura técnica con valor humano. Diseño que reduce fricciones y eleva conversiones.",
              "Digital experiences connecting technical architecture with human value. Design that reduces friction and elevates conversions."
            )}
            chips={["Figma", "Design Systems", "Wireframing", "Prototyping", "UX Research", "Accessibility"]}
            minHeight={220}
            delay={0.1}
          />

          {/* Databases & ORM/ODM */}
          <BentoCard
            title={t("Databases & ORM/ODM", "Databases & ORM/ODM")}
            accent="#3B82F6"
            tagColor="#3B82F6"
            tagLabel="Dev"
            description={t(
              "Bases de datos y ORM/ODM para gestionar datos de manera eficiente y coherente. Soluciones que garantizan integridad y rendimiento.",
              "Databases and ORM/ODM for efficient and consistent data management. Solutions that ensure integrity and performance."
            )}
            chips={["MySQL", "PostgreSQL", "MongoDB", "MariaDB", "Eloquent", "Doctrine", "Sequelize", "Mongoose"]}
            minHeight={220}
            delay={0.1}
          />

          {/* Infra & DevOps */}
          <BentoCard
            title={t("Infra & DevOps", "Infra & DevOps")}
            accent="#3B82F6"
            tagColor="#3B82F6"
            tagLabel="Infra"
            description={t(
              "Infraestructura robusta, escalable y automatizada. CI/CD, contenedores y observabilidad de extremo a extremo.",
              "Robust, scalable, and automated infrastructure. CI/CD, containers, and end-to-end observability."
            )}
            chips={["Docker", "Kubernetes", "Git", "AWS", "GitHub Actions", "Azure", "Firebase", "Oracle"]}
            minHeight={220}
            delay={0.2}
          />
        </div>
      </div>
    </section>
  );
}