import { motion, AnimatePresence } from "motion/react";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ExternalLink, Info } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import uFestivalImg from "@/imports/Schermafbeelding_2026-06-17_105535.png";
import saChatImg from "@/imports/Schermafbeelding_2026-06-17_113754.png";
import kioskImg from "@/imports/kiosk.png";
import kioskScreenshot1 from "@/imports/Schermafbeelding 2026-07-03 114750.png";
import kioskScreenshot2 from "@/imports/Schermafbeelding 2026-07-03 115633.png";
import kioskScreenshot3 from "@/imports/Schermafbeelding 2026-07-03 115655.png";
import uFestivalScreenshot1 from "@/imports/Schermafbeelding 2026-07-03 095750.png";
import uFestivalScreenshot2 from "@/imports/Schermafbeelding 2026-07-03 095841.png";
import uFestivalScreenshot3 from "@/imports/Schermafbeelding 2026-07-03 101328.png";
import saChatScreenshot1 from "@/imports/Schermafbeelding 2026-07-04 193057.png";
import saChatScreenshot2 from "@/imports/Schermafbeelding 2026-07-04 193107.png";
import saChatScreenshot3 from "@/imports/Schermafbeelding 2026-07-04 193142.png";
import saChatScreenshot4 from "@/imports/Schermafbeelding 2026-07-04 193154.png";
import saChatScreenshot5 from "@/imports/Schermafbeelding 2026-07-04 193307.png";

type Project = {
  id: string;
  title: string;
  year: string;
  type: string;
  role: string;
  status: string;
  description: string;
  features: string[];
  tags: string[];
  live: string | null;
  image?: string;
  images?: string[];
};

const projects: Project[] = [
  {
    id: "01",
    title: "Kiosk POS System",
    year: "2025",
    type: "E-commerce & Management",
    role: "Full-stack Developer",
    status: "Completed",
    description: "Een geavanceerd kassasysteem (POS) ontworpen voor winkels en kiosken. Dit project omvat een volledige klant-interface voor bestellingen gekoppeld aan een krachtig admin-panel voor voorraad- en orderbeheer.",
    features: [
      "Dynamisch product- en categoriebeheer",
      "Real-time orderstatus monitoring",
      "Administratief dashboard met statistieken",
      "Responsieve interface voor tablets en desktop",
      "PDO Prepared statements voor database veiligheid"
    ],
    tags: ["PHP", "MySQL", "JavaScript", "PDO", "CSS"],
    live: "https://u240787.gluwebsite.nl/kiosk/",
    image: kioskScreenshot1,
    images: [kioskScreenshot1, kioskScreenshot2, kioskScreenshot3],
  },
  {
    id: "02",
    title: "SA Real-time Chat",
    year: "2025",
    type: "Full-stack WebSockets",
    role: "Backend & DevOps",
    status: "Active Development",
    description: "Een moderne chat-applicatie die gebruik maakt van WebSockets voor instant messaging. Het platform ondersteunt meerdere kamers en biedt een vloeiende ervaring zonder dat de pagina ververst hoeft te worden.",
    features: [
      "Low-latency real-time communicatie",
      "Room-based chat architecture",
      "Gebruikersidentificatie en status",
      "Event-driven server architectuur",
      "Modern, donker thema design"
    ],
    tags: ["Node.js", "Socket.io", "Express", "JavaScript", "CSS"],
    live: "https://sa-chat-pi7y.onrender.com/",
    image: saChatScreenshot1,
    images: [saChatScreenshot1, saChatScreenshot2, saChatScreenshot3, saChatScreenshot4, saChatScreenshot5],
  },
  {
    id: "03",
    title: "U Festival PWA",
    year: "2025",
    type: "Interactive Event App",
    role: "Frontend Architect",
    status: "Live",
    description: "Een uitgebreide festival-app voor Utrechtse evenementen. De focus ligt op gebruiksvriendelijkheid en snelheid, met een volledig interactief blokkenschema en meertalige ondersteuning voor internationale bezoekers.",
    features: [
      "Interactief blokkenschema (drag/scroll)",
      "Persoonlijk programma maker",
      "Meertaligheid (Nederlands & Engels)",
      "Progressive Web App (PWA) mogelijkheden",
      "Geoptimaliseerd voor mobiel gebruik"
    ],
    tags: ["HTML", "TailwindCSS", "JavaScript"],
    live: "https://ufestival-rpa4.onrender.com/",
    image: uFestivalImg,
    images: [uFestivalImg, uFestivalScreenshot1, uFestivalScreenshot2, uFestivalScreenshot3],
  },
];

export function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [slideshowActive, setSlideshowActive] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (!selectedProject) {
      setSlideshowActive(false);
      setSlideIndex(0);
      return;
    }

    setSlideIndex(0);
    setSlideshowActive(false);
  }, [selectedProject]);

  useEffect(() => {
    if (!slideshowActive || !selectedProject?.images || selectedProject.images.length <= 1) {
      return;
    }

    const interval = window.setInterval(() => {
      setSlideIndex((current) => (current + 1) % selectedProject.images!.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, [slideshowActive, selectedProject]);

  return (
    <section
      id="projects"
      ref={ref}
      className="projects-section"
      style={{
        minHeight: "100vh",
        padding: "160px 24px",
        background: "#2a0a12",
        position: "relative",
      }}
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           style={{ marginBottom: "100px", textAlign: "center" }}
        >
          <span style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem",
            color: "#d9b566", letterSpacing: "0.4em", textTransform: "uppercase",
            display: "block", marginBottom: "16px",
          }}>
            03 // PROJECTEN
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif", fontWeight: 600,
            fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: 1.1,
            letterSpacing: "-0.02em", color: "#faf3e7", margin: 0,
          }}>
            Projecten
          </h2>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "120px" }}>
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: "grid",
                gridTemplateColumns: i % 2 === 0 ? "1fr 1fr" : "1fr 1fr",
                gap: "60px",
                alignItems: "center"
              }}
            >
              {/* Media Part: open detail overlay on click */}
              <div className="project-media" style={{ order: i % 2 === 0 ? 1 : 2 }}>
                <button
                  onClick={() => setSelectedProject(project)}
                  className="group"
                  style={{
                    display: "block",
                    borderRadius: "32px",
                    overflow: "hidden",
                    background: "rgba(74, 20, 35, 0.5)",
                    border: "1px solid rgba(217, 181, 102, 0.1)",
                    aspectRatio: "16/10",
                    position: "relative",
                    textDecoration: "none",
                    width: "100%",
                    padding: 0,
                    cursor: "pointer"
                  }}
                >
                   {project.image ? (
                     <ImageWithFallback
                       src={project.image}
                       alt={project.title}
                       style={{ 
                         width: "100%", height: "100%", objectFit: "cover",
                         transition: "transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)"
                       }}
                       className="group-hover:scale-105"
                     />
                   ) : (
                     <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "rgba(217, 181, 102,0.3)" }}>// PREVIEW MOCKUP</span>
                     </div>
                   )}
                   <div style={{
                     position: "absolute", inset: 0,
                     background: "linear-gradient(to top, rgba(42, 10, 18, 0.4), transparent)",
                     opacity: 0, transition: "opacity 0.3s"
                   }} className="group-hover:opacity-100" />
                   
                   <div style={{
                     position: "absolute", bottom: "20px", right: "20px"
                   }}>
                      <div style={{
                        display: "flex", alignItems: "center", gap: "8px",
                        padding: "12px 20px", background: "#d9b566", color: "#2a0a12",
                        borderRadius: "100px", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 600,
                        boxShadow: "0 8px 24px rgba(0,0,0,0.35)"
                      }}>
                         <Info size={18} /> Klik hier voor meer info
                      </div>
                   </div>
                </button>
              </div>

              {/* Text Part */}
              <div className="project-copy" style={{ order: i % 2 === 0 ? 2 : 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                   <span style={{ color: "#d9b566", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", fontWeight: 600 }}>{project.year}</span>
                   <div style={{ width: "40px", height: "1px", background: "rgba(217, 181, 102,0.3)" }} />
                   <span style={{ color: "#cdb4ac", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", textTransform: "uppercase" }}>{project.type}</span>
                </div>
                
                <h3 style={{
                  fontFamily: "'Playfair Display', serif", fontWeight: 600,
                  fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "#faf3e7",
                  margin: "0 0 24px 0", letterSpacing: "-0.02em"
                }}>
                  {project.title}
                </h3>
                
                {/* Inline description removed; details available in overlay */}


                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "40px" }}>
                   {project.tags.map(tag => (
                     <span key={tag} style={{
                       padding: "6px 14px", borderRadius: "100px",
                       background: "rgba(217, 181, 102,0.05)", border: "1px solid rgba(217, 181, 102,0.1)",
                       color: "#d9b566", fontSize: "0.75rem", fontFamily: "'Inter', sans-serif", fontWeight: 500
                     }}>
                        {tag}
                     </span>
                   ))}
                </div>

                <div style={{ display: "flex", gap: "32px" }}>
                   {project.live && (
                     <a href={project.live} style={{ 
                       display: "flex", alignItems: "center", gap: "8px", 
                       color: "#d9b566", textDecoration: "none", fontSize: "0.85rem", fontWeight: 600,
                       fontFamily: "'Inter', sans-serif", transition: "gap 0.2s"
                     }} onMouseEnter={e => e.currentTarget.style.gap = "12px"} onMouseLeave={e => e.currentTarget.style.gap = "8px"}>
                        LIVE VOORBEELD <ExternalLink size={18} />
                     </a>
                   )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detail overlay/modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: "fixed",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(0,0,0,0.6)",
                zIndex: 60,
                padding: "24px"
              }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                exit={{ y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="project-modal-card"
                style={{
                  width: "100%",
                  maxWidth: "920px",
                  borderRadius: "18px",
                  background: "#38101b",
                  padding: "28px",
                  boxShadow: "0 10px 40px rgba(42, 10, 18,0.6)",
                }}
              >
                <div className="project-modal-content" style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
                  <div className="project-modal-image" style={{ flex: "1 1 60%", borderRadius: "12px", overflow: "hidden", minHeight: "380px", position: "relative" }}>
                    <ImageWithFallback
                      src={
                        selectedProject.images && selectedProject.images.length > 0
                          ? selectedProject.images[slideIndex % selectedProject.images.length]
                          : selectedProject.image || ""
                      }
                      alt={selectedProject.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />

                    {selectedProject.images && selectedProject.images.length > 1 ? (
                      <>
                        <button
                          onClick={() => {
                            setSlideshowActive(false);
                            setSlideIndex((current) => (current - 1 + selectedProject.images!.length) % selectedProject.images!.length);
                          }}
                          style={{
                            position: "absolute",
                            top: "50%",
                            left: "16px",
                            transform: "translateY(-50%)",
                            width: "44px",
                            height: "44px",
                            borderRadius: "50%",
                            background: "rgba(0, 0, 0, 0.75)",
                            color: "#faf3e7",
                            border: "1px solid rgba(255,255,255,0.18)",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            zIndex: 10,
                          }}
                        >
                          ‹
                        </button>
                        <button
                          onClick={() => {
                            setSlideshowActive(false);
                            setSlideIndex((current) => (current + 1) % selectedProject.images!.length);
                          }}
                          style={{
                            position: "absolute",
                            top: "50%",
                            right: "16px",
                            transform: "translateY(-50%)",
                            width: "44px",
                            height: "44px",
                            borderRadius: "50%",
                            background: "rgba(0, 0, 0, 0.75)",
                            color: "#faf3e7",
                            border: "1px solid rgba(255,255,255,0.18)",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            zIndex: 10,
                          }}
                        >
                          ›
                        </button>
                        <div
                          style={{
                            position: "absolute",
                            bottom: "16px",
                            left: "50%",
                            transform: "translateX(-50%)",
                            padding: "6px 12px",
                            borderRadius: "999px",
                            background: "rgba(0,0,0,0.55)",
                            color: "#faf3e7",
                            fontSize: "0.9rem",
                            letterSpacing: "0.02em",
                            zIndex: 10,
                          }}
                        >
                          {slideIndex + 1} / {selectedProject.images.length}
                        </div>
                      </>
                    ) : null}
                  </div>
                  <div style={{ flex: "1 1 40%" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <h3 style={{ margin: 0, fontSize: "1.6rem", fontFamily: "'Playfair Display', serif", fontWeight: 600, color: "#faf3e7" }}>{selectedProject.title}</h3>
                        <p style={{ margin: "8px 0 16px", color: "#cdb4ac" }}>{selectedProject.type} • {selectedProject.year}</p>
                      </div>
                      <button onClick={() => setSelectedProject(null)} style={{ background: "transparent", border: "none", color: "#cdb4ac", cursor: "pointer", fontSize: "1.1rem" }}>✕</button>
                    </div>

                    <p style={{ color: "#e3d0c6", lineHeight: 1.6 }}>{selectedProject.description}</p>

                    <ul style={{ marginTop: "12px", color: "#cdb4ac" }}>
                      {selectedProject.features.map(f => (
                        <li key={f} style={{ marginBottom: "6px" }}>• {f}</li>
                      ))}
                    </ul>

                    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ display: "flex", gap: "12px", marginTop: "18px" }}>
                    <button
                      onClick={() => {
                        setSlideshowActive((value) => !value);
                        setSlideIndex(0);
                      }}
                      style={{
                        padding: "10px 18px",
                        background: slideshowActive ? "#6b1f33" : "#4a1423",
                        color: "#faf3e7",
                        border: "1px solid rgba(217, 181, 102,0.4)",
                        borderRadius: "12px",
                        cursor: "pointer",
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      {slideshowActive ? "Stop diavoorstelling" : "Start diavoorstelling"}
                    </button>
                    {slideshowActive && selectedProject.images && selectedProject.images.length > 1 ? (
                      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                        <button
                          onClick={() => setSlideIndex((current) => (current - 1 + selectedProject.images!.length) % selectedProject.images!.length)}
                          style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "12px",
                            border: "1px solid rgba(217, 181, 102,0.4)",
                            background: "transparent",
                            color: "#faf3e7",
                            cursor: "pointer",
                          }}
                        >
                          ‹
                        </button>
                        <span style={{ color: "#cdb4ac", fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>
                          {slideIndex + 1} / {selectedProject.images.length}
                        </span>
                        <button
                          onClick={() => setSlideIndex((current) => (current + 1) % selectedProject.images!.length)}
                          style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "12px",
                            border: "1px solid rgba(217, 181, 102,0.4)",
                            background: "transparent",
                            color: "#faf3e7",
                            cursor: "pointer",
                          }}
                        >
                          ›
                        </button>
                      </div>
                    ) : null}
                  </div>

                  <div style={{ display: "flex", gap: "12px" }}>
                    {selectedProject.live && (
                      <a href={selectedProject.live} target="_blank" rel="noopener noreferrer" style={{ padding: "10px 14px", background: "#4a1423", color: "#d9b566", borderRadius: "10px", textDecoration: "none" }}>
                        <ExternalLink size={16} style={{ verticalAlign: "middle", marginRight: "8px" }} /> Live voorbeeld
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
