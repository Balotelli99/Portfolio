import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Mail, Github, Linkedin } from "lucide-react";

export function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const cardStyle: React.CSSProperties = {
    background: "rgba(74, 20, 35, 0.55)",
    border: "1px solid rgba(217, 181, 102, 0.12)",
    borderRadius: "24px",
    padding: "28px",
    display: "flex",
    flexDirection: "column",
    gap: "22px",
  };

  const linkStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: "14px",
    color: "#faf3e7",
    textDecoration: "none",
    fontFamily: "'Inter', sans-serif",
    fontWeight: 600,
    fontSize: "0.98rem",
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="contact-section"
      style={{
        minHeight: "100vh",
        padding: "160px 40px",
        background: "#2a0a12",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Decor */}
      <div style={{
        position: "absolute", top: "50%", right: "-10%",
        width: "50vw", height: "50vw",
        background: "radial-gradient(circle, rgba(217, 181, 102,0.03) 0%, transparent 70%)",
        filter: "blur(80px)", pointerEvents: "none"
      }} />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.7rem", color: "#d9b566",
                letterSpacing: "0.4em", textTransform: "uppercase",
                marginBottom: "24px", display: "block",
              }}
            >
              04 // CONTACT
            </motion.span>

            <motion.h2
              initial={{ y: 40, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600,
                fontSize: "clamp(3rem, 7vw, 6rem)",
                lineHeight: 1,
                color: "#faf3e7",
                letterSpacing: "-0.03em",
                margin: "0 0 28px 0"
              }}
            >
              Stuur een bericht <br />
              of connect via.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.05rem", color: "#cdb4ac",
                lineHeight: 1.8, marginBottom: "40px",
                maxWidth: "500px"
              }}
            >
              Je kunt me direct mailen, mijn GitHub bekijken of een connectieverzoek sturen op LinkedIn. Ik reageer snel.
            </motion.p>

            <div style={cardStyle}>
              {[
                {
                  icon: <Mail size={20} />,
                  label: "Schoolmail",
                  value: "240504@student.glu.nl",
                  href: "mailto:240504@student.glu.nl",
                },
                {
                  icon: <Mail size={20} />,
                  label: "Persoonlijke mail",
                  value: "sultanavdi06@gmail.com",
                  href: "mailto:sultanavdi06@gmail.com",
                },
                {
                  icon: <Github size={20} />,
                  label: "GitHub",
                  value: "github.com/balotelli99",
                  href: "https://github.com/balotelli99",
                },
                {
                  icon: <Linkedin size={20} />,
                  label: "LinkedIn",
                  value: "linkedin.com/in/sultan-avdi-833680343",
                  href: "https://www.linkedin.com/in/sultan-avdi-833680343/",
                },
              ].map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  style={linkStyle}
                >
                  <span style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "16px",
                    display: "grid",
                    placeItems: "center",
                    background: "rgba(217, 181, 102,0.12)",
                    color: "#d9b566",
                  }}>
                    {item.icon}
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ color: "#faf3e7", fontWeight: 700 }}>{item.label}</span>
                    <span style={{ color: "#cdb4ac", fontSize: "0.95rem" }}>{item.value}</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{
                padding: "40px",
                borderRadius: "32px",
                border: "1px solid rgba(217, 181, 102, 0.1)",
                background: "rgba(74, 20, 35, 0.55)",
                boxShadow: "0 40px 120px rgba(0, 0, 0, 0.35)",
                minHeight: "360px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "2.5rem",
                fontWeight: 600,
                color: "#faf3e7",
                marginBottom: "18px",
              }}>
                Direct contact
              </span>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                color: "#cdb4ac",
                fontSize: "1rem",
                lineHeight: 1.8,
                marginBottom: "28px",
              }}>
                Gebruik de links om direct een e-mail te sturen of mijn professionele profielen te bekijken. Geen formulier, geen gedoe.
              </p>
              <div style={{ display: "grid", gap: "16px" }}>
                <a href="mailto:sultanavdi06@gmail.com" style={{
                  padding: "16px 20px",
                  borderRadius: "20px",
                  background: "rgba(217, 181, 102, 0.12)",
                  color: "#faf3e7",
                  textDecoration: "none",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                }}>
                  Mail me
                </a>
                <a href="https://github.com/balotelli99" target="_blank" rel="noopener noreferrer" style={{
                  padding: "16px 20px",
                  borderRadius: "20px",
                  border: "1px solid rgba(217, 181, 102, 0.18)",
                  color: "#faf3e7",
                  textDecoration: "none",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                }}>
                  Ga naar GitHub
                </a>
                <a href="https://www.linkedin.com/in/sultan-avdi-833680343/" target="_blank" rel="noopener noreferrer" style={{
                  padding: "16px 20px",
                  borderRadius: "20px",
                  border: "1px solid rgba(217, 181, 102, 0.18)",
                  color: "#faf3e7",
                  textDecoration: "none",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                }}>
                  Ga naar LinkedIn
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="footer-bar" style={{ marginTop: "120px", paddingTop: "40px", borderTop: "1px solid rgba(250, 243, 231, 0.05)", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#cdb4ac", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>
           <span>© 2026 Sultan Avdi. Alle rechten voorbehouden.</span>
           <div className="footer-links" style={{ display: "flex", gap: "24px" }}>
              <a href="mailto:sultanavdi06@gmail.com" style={{ color: "inherit", textDecoration: "none" }}>Persoonlijke mail</a>
              <a href="mailto:240504@student.glu.nl" style={{ color: "inherit", textDecoration: "none" }}>Schoolmail</a>
              <a href="https://github.com/balotelli99" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>GitHub</a>
              <a href="https://www.linkedin.com/in/sultan-avdi-833680343/" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>LinkedIn</a>
           </div>
        </div>
      </div>
    </section>
  );
}
