import { useEffect, useState } from "react";
import { LanguageProvider } from "./components/LanguageContext";
import { NavBar } from "./components/NavBar";
import { FloatingSocials } from "./components/FloatingSocials";
import { HeroSection } from "./components/HeroSection";
import { TechStackSection } from "./components/TechStackSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { TimelineSection } from "./components/TimelineSection";
import { PhilosophySection } from "./components/PhilosophySection";
import { FooterSection } from "./components/FooterSection";

function useActiveSection() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const sections = ["hero", "stack", "projects", "education", "philosophy", "contact"];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { threshold: 0.3, rootMargin: "-80px 0px -40% 0px" }
    );

    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return active;
}

export default function App() {
  const activeSection = useActiveSection();

  return (
    <LanguageProvider>
      <div
        style={{
          fontFamily: "'Inter', sans-serif",
          background: "#0D0F14",
          minHeight: "100vh",
          color: "#E6EAF2",
          overflowX: "hidden",
        }}
      >
        {/* Navigation */}
        <NavBar activeSection={activeSection} />

        {/* Floating social icons */}
        <FloatingSocials />

        {/* Main content */}
        <main>
          <HeroSection />

          {/* 120px separator */}
          <div style={{ height: 1, background: "rgba(59,130,246,0.08)" }} />

          <TechStackSection />

          <div style={{ height: 1, background: "rgba(59,130,246,0.06)" }} />

          <ProjectsSection />

          <div style={{ height: 1, background: "rgba(139,92,246,0.06)" }} />

          <TimelineSection />

          <div style={{ height: 1, background: "rgba(59,130,246,0.06)" }} />

          <PhilosophySection />
        </main>

        <FooterSection />

        {/* Global styles */}
        <style>{`
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }

          html {
            scroll-behavior: smooth;
          }

          body {
            background: #0D0F14;
            color: #E6EAF2;
          }

          ::-webkit-scrollbar {
            width: 6px;
          }

          ::-webkit-scrollbar-track {
            background: #0D0F14;
          }

          ::-webkit-scrollbar-thumb {
            background: rgba(59,130,246,0.3);
            border-radius: 3px;
          }

          ::-webkit-scrollbar-thumb:hover {
            background: rgba(59,130,246,0.5);
          }

          @media (max-width: 768px) {
            /* Hero responsive */
            .hero-grid {
              grid-template-columns: 1fr !important;
            }

            /* Bento grid responsive */
            .bento-grid {
              grid-template-columns: 1fr !important;
            }

            /* Projects responsive */
            .project-card {
              grid-template-columns: 1fr !important;
            }

            /* Timeline responsive */
            .timeline-grid {
              grid-template-columns: 1fr !important;
            }

            /* Footer responsive */
            .footer-grid {
              grid-template-columns: 1fr !important;
            }

            /* Philosophy grid responsive */
            .philosophy-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </LanguageProvider>
  );
}
