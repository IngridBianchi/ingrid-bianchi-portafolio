import { useLang } from "./LanguageContext";

interface NavBarProps {
  activeSection: string;
}

export function NavBar({ activeSection }: NavBarProps) {
  const { lang, setLang, t } = useLang();

  const links = [
    { id: "stack", label: t("Stack", "Stack") },
    { id: "projects", label: t("Proyectos", "Projects") },
    { id: "education", label: t("Educación", "Education") },
    { id: "contact", label: t("Contacto", "Contact") },
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "rgba(13,15,20,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(59,130,246,0.08)",
      }}
    >
      <div
        className="mx-auto flex items-center justify-between"
        style={{ maxWidth: 1280, padding: "0 32px", height: 64 }}
      >
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2"
          style={{ fontFamily: "'Fira Code', monospace", color: "#3B82F6", fontSize: 15, fontWeight: 500 }}
        >
          <span style={{ color: "#8B5CF6" }}>&lt;</span>
          <span style={{ color: "#E6EAF2" }}>arq</span>
          <span style={{ color: "#3B82F6" }}>.</span>
          <span>dev</span>
          <span style={{ color: "#8B5CF6" }}>/&gt;</span>
        </button>

        {/* Nav links */}
        <nav className="hidden md:flex items-center" style={{ gap: 32 }}>
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 500,
                color: activeSection === link.id ? "#3B82F6" : "#9BA3B4",
                letterSpacing: "-0.01em",
                transition: "color 0.2s",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
              onMouseEnter={(e) => { if (activeSection !== link.id) (e.target as HTMLElement).style.color = "#E6EAF2"; }}
              onMouseLeave={(e) => { if (activeSection !== link.id) (e.target as HTMLElement).style.color = "#9BA3B4"; }}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Lang toggle */}
        <div
          className="flex items-center"
          style={{
            background: "#151922",
            border: "1px solid #1B2130",
            borderRadius: 10,
            padding: "4px",
            gap: 2,
          }}
        >
          {(["es", "en"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              style={{
                fontFamily: "'Fira Code', monospace",
                fontSize: 12,
                fontWeight: 500,
                padding: "4px 12px",
                borderRadius: 7,
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
                background: lang === l ? "#3B82F6" : "transparent",
                color: lang === l ? "#fff" : "#9BA3B4",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
