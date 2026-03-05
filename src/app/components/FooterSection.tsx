import { motion } from "motion/react";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { useLang } from "./LanguageContext";
import { useIsMobile } from "./ResponsiveHero";

export function FooterSection() {
  const { t } = useLang();
  const isMobile = useIsMobile();

  return (
    <footer
      id="contact"
      style={{
        background: "#0D0F14",
        borderTop: "1px solid rgba(59,130,246,0.1)",
        paddingTop: 80,
        paddingBottom: 60,
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 32px",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: 64,
            alignItems: "start",
          }}
        >
          {/* Left */}
          <div>
            <div
              style={{
                fontFamily: "'Fira Code', monospace",
                fontSize: 13,
                color: "#3B82F6",
                letterSpacing: "0.1em",
                marginBottom: 16,
              }}
            >
              <span style={{ color: "#8B5CF6" }}>&lt;</span>
              arq<span style={{ color: "#3B82F6" }}>.</span>dev
              <span style={{ color: "#8B5CF6" }}>/&gt;</span>
            </div>

            <h3
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: 28,
                color: "#E6EAF2",
                letterSpacing: "-0.01em",
                marginBottom: 12,
                lineHeight: "120%",
              }}
            >
              {t("Full Stack Developer & UX Designer", "Full Stack Developer & UX Designer")}
            </h3>

            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                color: "#9BA3B4",
                lineHeight: "160%",
                maxWidth: 380,
                marginBottom: 32,
              }}
            >
              {t(
                "Cerrando la brecha entre arquitectura técnica y experiencia humana.",
                "Bridging the gap between technical architecture and human experience."
              )}
            </p>

            {/* Social links */}
            <div style={{ display: "flex", gap: 20 }}>
              {[
                { icon: Github, href: "https://github.com/IngridBianchi", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/ingrid-lorena-bianchi", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    color: "#9BA3B4",
                    textDecoration: "none",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 14,
                    fontWeight: 500,
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#3B82F6")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#9BA3B4")}
                >
                  <Icon size={16} strokeWidth={1.5} />
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Right — Contact */}
          <div>
            <div
              style={{
                fontFamily: "'Fira Code', monospace",
                fontSize: 12,
                color: "#9BA3B4",
                letterSpacing: "0.08em",
                marginBottom: 16,
                textTransform: "uppercase",
              }}
            >
              {t("// Contacto", "// Contact")}
            </div>

            <h4
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: 24,
                color: "#E6EAF2",
                letterSpacing: "-0.01em",
                marginBottom: 24,
                lineHeight: "130%",
              }}
            >
              {t("¿Tenés un proyecto en mente?", "Got a project in mind?")}
            </h4>

            {/* Email */}
            <a
              href="mailto:bianchi.ingrid204@gmail.com"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: 18,
                color: "#3B82F6",
                textDecoration: "none",
                marginBottom: 24,
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#60A5FA")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#3B82F6")}
            >
              <Mail size={20} strokeWidth={1.5} />
              hola@arq.dev
            </a>

            {/* CTA */}
            <a
              href="mailto:bianchi.ingrid204@gmail.com"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: 15,
                height: 48,
                paddingLeft: 28,
                paddingRight: 28,
                borderRadius: 12,
                background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
                color: "#fff",
                textDecoration: "none",
                transition: "opacity 0.2s, box-shadow 0.2s",
                letterSpacing: "-0.01em",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.opacity = "0.9";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 32px rgba(59,130,246,0.35)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.opacity = "1";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
              }}
            >
              {t("Hablemos", "Let's talk")}
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div
          style={{
            marginTop: 56,
            paddingTop: 24,
            borderTop: "1px solid rgba(230,234,242,0.05)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <span
            style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: 12,
              color: "rgba(155,163,180,0.5)",
              letterSpacing: "0.04em",
            }}
          >
            © 2025 · {t("Diseñado y desarrollado con", "Designed and built with")} ♥
          </span>
          <span
            style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: 12,
              color: "rgba(155,163,180,0.35)",
              letterSpacing: "0.04em",
            }}
          >
            React · TypeScript · Tailwind
          </span>
        </div>
      </div>
    </footer>
  );
}