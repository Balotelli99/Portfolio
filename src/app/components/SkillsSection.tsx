import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const techStack = [
  "PHP",
  "JavaScript",
  "CRUD",
  "CSS / Tailwind",
  "MySQL",
  "HTML",
  "GitHub",
];

const softSkills = ["Probleemoplossend", "Teamplayer", "Leergierig", "Detailgericht"];

export function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      ref={ref}
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "160px 40px",
        background: "#020617",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ marginBottom: "80px" }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.7rem",
              color: "#10b981",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "16px",
            }}
          >
            02 // VAARDIGHEDEN
          </span>
          <h2
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "#f8fafc",
              margin: 0,
            }}
          >
            Skills
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              color: "#94a3b8",
              lineHeight: 1.7,
              marginTop: "16px",
              maxWidth: "720px",
            }}
          >
            Technieken en manieren waarop ik projecten bouw, met aandacht voor zowel ontwikkeling als samenwerking.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: "16px",
          }}
        >
          {techStack.map((tech, i) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              style={{
                background: "rgba(15, 23, 42, 0.6)",
                border: "1px solid rgba(16, 185, 129, 0.2)",
                borderRadius: "16px",
                padding: "18px 20px",
                textAlign: "center",
                color: "#f8fafc",
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 600,
                fontSize: "1rem",
              }}
            >
              {tech}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          style={{
            marginTop: "40px",
            padding: "24px",
            borderRadius: "20px",
            border: "1px solid rgba(16, 185, 129, 0.25)",
            background: "linear-gradient(135deg, rgba(16, 185, 129, 0.16), rgba(15, 23, 42, 0.7))",
            boxShadow: "0 10px 40px rgba(16, 185, 129, 0.1)",
          }}
        >
          <h3
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 700,
              fontSize: "1.15rem",
              color: "#f8fafc",
              marginBottom: "16px",
            }}
          >
            Soft skills
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            {softSkills.map((skill) => (
              <span
                key={skill}
                style={{
                  padding: "10px 14px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  background: "rgba(255,255,255,0.08)",
                  color: "#ecfdf5",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.95rem",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
