import { Github, Linkedin, MessageCircle } from "lucide-react";

const socials = [
  {
    icon: Github,
    href: "https://github.com/IngridBianchi",
    label: "GitHub",
    color: "#9BA3B4",
    hoverColor: "#3B82F6",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/ingrid-lorena-bianchi",
    label: "LinkedIn",
    color: "#9BA3B4",
    hoverColor: "#3B82F6",
  },
  {
    icon: MessageCircle,
    href: "https://wa.me/543434648300",
    label: "WhatsApp",
    color: "#9BA3B4",
    hoverColor: "#8B5CF6",
  },
];

export function FloatingSocials() {
  return (
    <div
      className="fixed hidden lg:flex flex-col items-center z-40"
      style={{
        left: 28,
        top: "50%",
        transform: "translateY(-50%)",
        gap: 24,
      }}
    >
      {socials.map(({ icon: Icon, href, label, color, hoverColor }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          style={{ color, transition: "color 0.2s, filter 0.2s" }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.color = hoverColor;
            el.style.filter = `drop-shadow(0 0 6px ${hoverColor}99)`;
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.color = color;
            el.style.filter = "none";
          }}
        >
          <Icon size={20} strokeWidth={1.5} />
        </a>
      ))}
      <div
        style={{
          width: 1,
          height: 56,
          background: "linear-gradient(to bottom, #3B82F640, transparent)",
        }}
      />
    </div>
  );
}
