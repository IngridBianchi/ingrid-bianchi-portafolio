import { motion } from "motion/react";
import { useRef, useState } from "react";
import { Github, Play } from "lucide-react";
import { useLang } from "./LanguageContext";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useIsMobile } from "./ResponsiveHero";

const aminesApiImage = new URL("../../imports/AminesAPI.jpeg", import.meta.url).href;
const newsCmsImage = new URL("../../imports/newspulse.png", import.meta.url).href;
const imageResizerImage = new URL("../../imports/image-resizer.png", import.meta.url).href;
const apichatImage = new URL("../../imports/apichat.png", import.meta.url).href;

interface Tag {
  label: string;
  color: string;
}

interface Metric {
  value: string;
  label: string;
}

interface Project {
  title: string;
  tags: Tag[];
  problem: string;
  solution: string;
  metrics: Metric[];
  tech: string[];
  image: string;
  repoUrl: string;
  videoUrl?: string;
  reversed?: boolean;
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isMobile = useIsMobile();
  const canPlayInlineDemo = Boolean(project.videoUrl);

  const imageCol = project.reversed && !isMobile ? "order-2" : "order-1";
  const textCol = project.reversed && !isMobile ? "order-1" : "order-2";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        gap: 48,
        alignItems: "center",
        padding: "48px 0",
      }}
    >
      {/* Image */}
      <div
        className={imageCol}
        style={{
          borderRadius: 20,
          overflow: "hidden",
          border: "1px solid rgba(59,130,246,0.12)",
          aspectRatio: "16/10",
          position: "relative",
        }}
      >
        {isPlaying && canPlayInlineDemo ? (
          <>
            <video
              ref={videoRef}
              src={project.videoUrl}
              autoPlay
              controls
              muted
              playsInline
              preload="metadata"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "contain",
                background: "#000",
                display: "block",
              }}
              onError={() => {
                setIsPlaying(false);
              }}
            />
            <button
              type="button"
              onClick={() => {
                if (videoRef.current) {
                  videoRef.current.pause();
                  videoRef.current.currentTime = 0;
                }
                setIsPlaying(false);
              }}
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                border: "1px solid rgba(230,234,242,0.2)",
                background: "rgba(13,15,20,0.78)",
                color: "#E6EAF2",
                borderRadius: 8,
                padding: "6px 10px",
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </>
        ) : (
          <>
            <ImageWithFallback
              src={project.image}
              alt={project.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.6s ease",
                transform: hovered ? "scale(1.04)" : "scale(1)",
                filter: "brightness(0.75)",
              }}
            />
            {/* Overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(135deg, rgba(59,130,246,0.12) 0%, transparent 60%)",
              }}
            />
          </>
        )}
      </div>

      {/* Text */}
      <div className={textCol} style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {/* Number */}
        <div
          style={{
            fontFamily: "'Fira Code', monospace",
            fontSize: 13,
            color: "rgba(59,130,246,0.5)",
            letterSpacing: "0.08em",
            marginBottom: 12,
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
            fontSize: 32,
            color: "#E6EAF2",
            letterSpacing: "-0.01em",
            marginBottom: 16,
            lineHeight: "115%",
          }}
        >
          {project.title}
        </h3>

        {/* Tags */}
        <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
          {project.tags.map((tag) => (
            <span
              key={tag.label}
              style={{
                fontFamily: "'Fira Code', monospace",
                fontSize: 12,
                color: tag.color,
                background: tag.color + "15",
                border: `1px solid ${tag.color}30`,
                borderRadius: 6,
                padding: "3px 10px",
              }}
            >
              [{tag.label}]
            </span>
          ))}
        </div>

        {/* Description */}
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 16,
            color: "#9BA3B4",
            lineHeight: "160%",
            maxWidth: 480,
            marginBottom: 24,
          }}
        >
          {project.solution}
        </p>

        {/* Metrics */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
            marginBottom: 28,
            padding: "20px 24px",
            background: "#151922",
            border: "1px solid rgba(230,234,242,0.06)",
            borderRadius: 14,
          }}
        >
          {project.metrics.map((m) => (
            <div key={m.label}>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: 28,
                  color: "#3B82F6",
                  letterSpacing: "-0.02em",
                  lineHeight: "100%",
                }}
              >
                {m.value}
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  color: "#9BA3B4",
                  marginTop: 4,
                  lineHeight: "140%",
                }}
              >
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Tech chips */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
          {project.tech.map((t) => (
            <span
              key={t}
              style={{
                fontFamily: "'Fira Code', monospace",
                fontSize: 11,
                color: "#9BA3B4",
                background: "rgba(230,234,242,0.04)",
                border: "1px solid rgba(230,234,242,0.08)",
                borderRadius: 5,
                padding: "3px 8px",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action links */}
        <div style={{ display: "flex", gap: 16 }}>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: "#3B82F6",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#60A5FA")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#3B82F6")}
          >
            <Github size={15} />
            Repo
          </a>
          <button
            type="button"
            onClick={() => {
              if (!canPlayInlineDemo) return;
              setIsPlaying(true);

              requestAnimationFrame(() => {
                if (!videoRef.current) return;
                videoRef.current.currentTime = 0;
                void videoRef.current.play();
              });
            }}
            disabled={!canPlayInlineDemo}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: canPlayInlineDemo ? "#8B5CF6" : "#6B7280",
              textDecoration: "none",
              transition: "color 0.2s",
              background: "transparent",
              border: "none",
              padding: 0,
              cursor: canPlayInlineDemo ? "pointer" : "not-allowed",
            }}
            onMouseEnter={(e) => {
              if (!canPlayInlineDemo) return;
              (e.currentTarget as HTMLButtonElement).style.color = "#A78BFA";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = canPlayInlineDemo ? "#8B5CF6" : "#6B7280";
            }}
          >
            <Play size={15} />
            Demo
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const { t } = useLang();

  const projects: Project[] = [
    {
      title: "AminesAPI",
      tags: [
        { label: "Dev", color: "#3B82F6" },
        { label: "Arch", color: "#8B5CF6" },
      ],
      problem: t("Sistema distribuido con alta concurrencia", "High-concurrency distributed system"),
      solution: t(
        "AminesApi es una API RESTful desarrollada en .NET 8 organizada en capas y diseñada para manejar información de adultos y niños mediante operaciones completas de CRUD. El proyecto incorpora una arquitectura modular con microservicios y mensajería asíncrona usando RabbitMQ, permitiendo crecimiento y clasificación de datos fuera del flujo principal, y persistencia en Oracle Autonomous Database con almacenamiento de imágenes en Oracle Cloud Object Storage. Además, la API está documentada con Swagger para exploración interactiva.",
        "AminesApi is a RESTful API developed in .NET 8, organized in layers and designed to handle information for adults and children through full CRUD operations. The project incorporates a modular architecture with microservices and asynchronous messaging using RabbitMQ, allowing growth and classification of data outside the main flow, and persistence in Oracle Autonomous Database with image storage in Oracle Cloud Object Storage. Additionally, the API is documented with Swagger for interactive exploration."
      ),
      metrics: [
        { value: "12+", label: t("Microservicios", "Microservices") },
        { value: "99.9%", label: t("Uptime", "Uptime") },
        { value: "3x", label: t("Escalabilidad", "Scalability") },
      ],
      tech: [".NET 8", "ASP.NET Core", "C#", "Entity Framework Core", "Oracle ADB", "RabbitMQ", "Python", "Docker", "OCI Object Storage", "Swagger", "Clean Architecture", "DDD", "REST"],
      image: aminesApiImage,
      repoUrl: "https://github.com/IngridBianchi/AminesApi",
    },
    {
      title: "NewsPulse",
      tags: [
        { label: "IA", color: "#3B82F6" },
        { label: "WebApp", color: "#22C55E" },
      ],
      problem: t("Sobrecarga informativa y dificultad para acceder a noticias claras",
        "Information overload and difficulty accessing clear news"),
      solution: t(
        "Plataforma que integra inteligencia artificial para generar resúmenes automáticos y facilitar el acceso a titulares relevantes. Experiencia de usuario optimizada con navegación por categorías, recomendaciones personalizadas y diseño moderno.",
        "Platform that integrates artificial intelligence to generate automatic summaries and facilitate access to relevant headlines. User experience optimized with category navigation, personalized recommendations, and modern design."),
      metrics: [
        { value: "5s", label: t("Tiempo promedio de resumen", "Avg summary time") },
        { value: "100%", label: t("Noticias clasificadas", "Classified news") },
        { value: "24/7", label: t("Disponibilidad", "Availability") },
      ],
      tech: ["React", "Vite", "TailwindCSS", "Node.js", "Express", "MongoDB", "Railway", "CI/CD"],
      image: newsCmsImage,
      repoUrl: "https://github.com/IngridBianchi/NewsPulse",
      videoUrl: "/videos/newspulse-demo-1.mp4",
      reversed: true,
    },
    {
      title: "ApiChat",
      tags: [
        { label: "Backend", color: "#3B82F6" },
        { label: "Chat", color: "#22C55E" },
      ],
      problem: t(
        "Necesidad de comunicación en tiempo real con seguridad y escalabilidad",
        "Need for real-time communication with security and scalability"
      ),
      solution: t(
        "ApiChat es un backend de chat en vivo desarrollado para demostrar cómo un sistema puede ser seguro, escalable y listo para producción desde el día uno. Incluye autenticación robusta con access/refresh tokens, mensajería instantánea con Socket.IO, arquitectura modular en capas, seguridad aplicada con rate limiting y validaciones fuertes, observabilidad con métricas Prometheus y logging estructurado, además de pruebas automatizadas unitarias e integración.",
        "ApiChat is a live chat backend built to showcase how a system can be secure, scalable, and production-ready from day one. It features robust authentication with access/refresh tokens, instant messaging with Socket.IO, modular layered architecture, applied security with rate limiting and strong validations, observability with Prometheus metrics and structured logging, plus automated unit and integration tests."
      ),
      metrics: [
        { value: "100%", label: t("Mensajes en tiempo real", "Real-time messaging") },
        { value: "Robusta", label: t("Autenticación segura", "Secure authentication") },
        { value: "Escalable", label: t("Despliegue horizontal con Redis", "Horizontal scaling with Redis") },
      ],
      tech: [
        "Node.js",
        "Express",
        "Socket.IO",
        "Redis Adapter",
        "Zod",
        "JWT (Access/Refresh Tokens)",
        "Prometheus",
        "Pino Logging",
        "Docker",
        "Clean Architecture",
        "SOLID"
      ],
      image: apichatImage, 
      repoUrl: "https://github.com/IngridBianchi/ApiChat",
      videoUrl: "/videos/apichat-demo.mp4", 
      reversed: false,
    },
    {
      title: "Image Resizer Pipeline",
      tags: [
        { label: "DevOps", color: "#3B82F6" },
        { label: "Cloud", color: "#22C55E" },
      ],
      problem: t(
        "Necesidad de procesar imágenes de manera escalable y confiable en la nube",
        "Need to process images in a scalable and reliable way in the cloud"
      ),
      solution: t(
        "Servicio completo de redimensionamiento de imágenes en AWS que integra buckets S3 de entrada/salida, funciones Lambda en Node.js 20 con Sharp, infraestructura reproducible con Terraform y despliegue automatizado mediante GitHub Actions.",
        "Complete image resizing service in AWS integrating input/output S3 buckets, Node.js 20 Lambda functions with Sharp, reproducible infrastructure with Terraform, and automated deployment via GitHub Actions."
      ),
      metrics: [
        { value: "100%", label: t("Despliegue automatizado", "Automated deployment") },
        { value: "Node.js 20", label: t("Runtime actualizado", "Updated runtime") },
        { value: "Lock seguro", label: t("Terraform con DynamoDB", "Terraform with DynamoDB") },
      ],
      tech: [
        "AWS Lambda",
        "S3",
        "API Gateway",
        "Node.js 20",
        "Sharp",
        "Terraform",
        "GitHub Actions",
        "DynamoDB"
      ],
      image: imageResizerImage,
      repoUrl: "https://github.com/IngridBianchi/Image-Resizer-Pipeline",
      videoUrl: "/videos/image-resizer-demo.mp4",
      reversed: true,
    },
  ];

  return (
    <section
      id="projects"
      style={{
        background: "#0D0F14",
        paddingTop: 140,
        paddingBottom: 140,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 16 }}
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
            {t("Case Studies", "Case Studies")}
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
            {t("Proyectos Seleccionados", "Selected Projects")}
          </h2>
        </motion.div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: "linear-gradient(90deg, #3B82F620, #8B5CF620, transparent)",
            marginBottom: 0,
          }}
        />

        {/* Projects */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {projects.map((project, i) => (
            <div key={project.title}>
              <ProjectCard project={project} index={i} />
              {i < projects.length - 1 && (
                <div
                  style={{
                    height: 1,
                    background: "rgba(230,234,242,0.06)",
                    margin: "0 0",
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}