import { motion } from "motion/react";
import { useLang } from "./LanguageContext";
import { useIsMobile } from "./ResponsiveHero";

interface TimelineEvent {
  year: string;
  title: string;
  institution: string;
  description: string;
  category: "education" | "certification" | "ai";
  badge?: string;
  highlight?: boolean;
}

function TimelineCard({ event, index }: { event: TimelineEvent; index: number }) {
  const isHighlight = event.highlight;

  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
      style={{
        display: "flex",
        gap: 24,
        alignItems: "flex-start",
        position: "relative",
      }}
    >
      {/* Timeline dot */}
      <div
        style={{
          position: "relative",
          flexShrink: 0,
          width: 12,
          display: "flex",
          justifyContent: "center",
          paddingTop: 4,
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: isHighlight
              ? "linear-gradient(135deg, #3B82F6, #8B5CF6)"
              : "#1B2130",
            border: `2px solid ${isHighlight ? "#3B82F6" : "rgba(59,130,246,0.3)"}`,
            boxShadow: isHighlight ? "0 0 12px rgba(59,130,246,0.5)" : "none",
            transition: "all 0.3s",
            flexShrink: 0,
          }}
        />
      </div>

      {/* Card */}
      <div
        style={{
          background: isHighlight
            ? "linear-gradient(135deg, rgba(59,130,246,0.06) 0%, rgba(139,92,246,0.06) 100%)"
            : "#151922",
          border: isHighlight
            ? "1px solid rgba(59,130,246,0.25)"
            : "1px solid rgba(230,234,242,0.06)",
          borderRadius: 16,
          padding: 24,
          maxWidth: 600,
          width: "100%",
          position: "relative",
          boxShadow: isHighlight ? "0 0 40px rgba(59,130,246,0.08)" : "none",
          marginBottom: 0,
        }}
      >
        {/* Badge */}
        {event.badge && (
          <div
            style={{
              position: "absolute",
              top: -12,
              right: 16,
              background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
              color: "#fff",
              fontFamily: "'Fira Code', monospace",
              fontSize: 11,
              fontWeight: 500,
              padding: "3px 10px",
              borderRadius: 20,
              letterSpacing: "0.06em",
            }}
          >
            {event.badge}
          </div>
        )}

        {/* Year */}
        <div
          style={{
            fontFamily: "'Fira Code', monospace",
            fontSize: 12,
            color: isHighlight ? "#3B82F6" : "#9BA3B4",
            marginBottom: 6,
            letterSpacing: "0.06em",
          }}
        >
          {event.year}
        </div>

        {/* Title */}
        <h4
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: 18,
            color: "#E6EAF2",
            marginBottom: 4,
            letterSpacing: "-0.01em",
          }}
        >
          {event.title}
        </h4>

        {/* Institution */}
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            color: isHighlight ? "#8B5CF6" : "#9BA3B4",
            marginBottom: 8,
            fontWeight: 500,
          }}
        >
          {event.institution}
        </div>

        {/* Description */}
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            color: "#9BA3B4",
            lineHeight: "160%",
          }}
        >
          {event.description}
        </p>
      </div>
    </motion.div>
  );
}

export function TimelineSection() {
  const { t } = useLang();
  const isMobile = useIsMobile();

  const categories = [
    {
      label: t("Educación Formal", "Formal Education"),
      color: "#3B82F6",
      events: [
        {
          year: "2019 – 2024",
          title: t("Analista de Sistemas", "Systems Analyst"),
          institution: "Universidad Autonoma de Entre Ríos - Facultad de Ciencias y Tecnología",
          description: t(
            "Formación en arquitectura de software, bases de datos, sistemas distribuidos y metodologías ágiles.",
            "Training in software architecture, databases, distributed systems, and agile methodologies."
          ),
          category: "education" as const,
        },
        {
          year: "2013 – 2018",
          title: t("Licenciada en Marketing", "Marketing Degree"),
          institution: t("Universidad Autonoma de Entre Ríos - Facultad de Ciencias y Gestión", "Autonomous University of Entre Ríos - Faculty of Science and Management"),
          description: t(
            "Fundamentos de marketing digital, investigación de mercados, comportamiento del consumidor y gestión de marcas.",
            "Foundation in digital marketing, market research, consumer behavior, and brand management."
          ),
          category: "education" as const,
        },
      ],
    },
    {
      label: t("IA & DevOps — Destacado", "AI & DevOps — Featured"),
      color: "linear-gradient(90deg, #3B82F6, #8B5CF6)",
      events: [
        {
          year: "2025",
          title: t("Desarrollo Inteligente con IA", "Intelligent Development with AI"),
          institution: "Santander Open Academy",
          description: t(
            "Integración de modelos de IA en flujos de desarrollo, prompt engineering, RAG patterns y herramientas de desarrollo asistido.",
            "Integration of AI models into development workflows, prompt engineering, RAG patterns, and assisted development tools."
          ),
          category: "ai" as const,
          highlight: true,
          badge: "2025 · IA",
        },
        {
          year: "2025",
          title: "DevOps",
          institution: "Udemy",
          description: t(
            "Me formé en los principios de DevOps y en la implementación de flujos completos de CI/CD con herramientas modernas. Aprendí a usar Docker, Kubernetes, Jenkins, AWS y Ansible para automatizar despliegues, orquestar contenedores y optimizar la infraestructura en la nube.",
            "I trained in the principles of DevOps and the implementation of complete CI/CD pipelines with modern tools. I learned to use Docker, Kubernetes, Jenkins, AWS, and Ansible to automate deployments, orchestrate containers, and optimize cloud infrastructure."
          ),
          category: "certification" as const,
          highlight: true,
          badge: "2025 · DevOps",
        },
      ],
    },
    {
      label: t("Certificaciones Técnicas", "Technical Certifications"),
      color: "#8B5CF6",
      events: [
        {
          year: "2023",
          title: "Diseño UX/UI",
          institution: "Coursera",
          description: t(
            "Curso centrado en los principios de diseño UX/UI, incluyendo investigación de usuarios, wireframing, prototipado y pruebas de usabilidad para crear interfaces intuitivas y atractivas.",
            "Course focused on the principles of UX/UI design, including user research, wireframing, prototyping, and usability testing to create intuitive and engaging interfaces."
          ),
          category: "certification" as const,
        },
        {
          year: "2025",
          title: "Building Web Applications in PHP",
          institution: "University of Michigan",
          description: t(
            "Curso centrado en el desarrollo de aplicaciones web con PHP, cubriendo desde los fundamentos del lenguaje hasta la integración con bases de datos y la implementación de patrones de diseño para crear aplicaciones robustas y escalables.",
            "Course focused on web application development with PHP, covering everything from the fundamentals of the language to database integration and the implementation of design patterns to create robust and scalable applications."
          ),
          category: "certification" as const,
        },
        {
          year: "2025",
          title: "Learn Object-Oriented Programming with PHP",
          institution: "Coursera",
          description: t(
            "Curso centrado en la programación orientada a objetos con PHP. Aprendí a diseñar e implementar clases, objetos, herencia, polimorfismo y encapsulación para crear aplicaciones modulares y mantenibles.",
            "Course focused on object-oriented programming with PHP. I learned to design and implement classes, objects, inheritance, polymorphism, and encapsulation to create modular and maintainable applications."
          ),
          category: "certification" as const,
        },
        {
          year: "2023",
          title: "Build a free website with WordPress",
          institution: "Coursera",
          description: t(
            "Curso centrado en la creación de sitios web gratuitos utilizando WordPress. Aprendí a configurar, personalizar y gestionar sitios web, incluyendo la instalación de temas y plugins, y la optimización para SEO.",
            "Course focused on building free websites using WordPress. I learned to set up, customize, and manage websites, including installing themes and plugins, and optimizing for SEO."
          ),
          category: "certification" as const,
        },
      ],
    },
  ];

  return (
    <section
      id="education"
      style={{
        background: "#0D0F14",
        paddingTop: 140,
        paddingBottom: 140,
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 72 }}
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
            {t("Trayectoria", "Journey")}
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
            {t("Educación & Certificaciones", "Education & Certifications")}
          </h2>
        </motion.div>

        {/* Timeline grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "260px 1fr",
            gap: 64,
            alignItems: "start",
          }}
        >
          {/* Left — category labels */}
          <div
            style={{
              display: isMobile ? "none" : "flex",
              flexDirection: "column",
              gap: 0,
              position: "sticky",
              top: 100,
            }}
          >
            {categories.map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 12,
                  padding: "16px 0",
                  borderBottom: i < categories.length - 1 ? "1px solid rgba(230,234,242,0.05)" : "none",
                }}
              >
                <div
                  style={{
                    width: 3,
                    height: 40,
                    borderRadius: 2,
                    background: typeof cat.color === "string" && cat.color.startsWith("linear")
                      ? cat.color
                      : cat.color,
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#E6EAF2",
                    lineHeight: "140%",
                  }}
                >
                  {cat.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Right — timeline events */}
          <div style={{ position: "relative" }}>
            {/* Vertical line */}
            <div
              style={{
                position: "absolute",
                left: 5,
                top: 8,
                bottom: 0,
                width: 2,
                background: "rgba(59,130,246,0.2)",
              }}
            />

            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {categories.map((cat, ci) => (
                <div key={ci}>
                  {cat.events.map((event, ei) => (
                    <div key={ei} style={{ marginBottom: 32 }}>
                      <TimelineCard event={event} index={ci * 3 + ei} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}