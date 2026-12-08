import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Database, Lightbulb, Monitor, ScanSearch, Server, Sprout, Users } from "lucide-react";

const skillGroups = [
  {
    title: "Frontend",
    subtitle: "Wat de bezoeker ziet",
    icon: Monitor,
    skills: [
      { name: "HTML", usedIn: "U Festival" },
      { name: "CSS / Tailwind", usedIn: "Alle projecten" },
      { name: "JavaScript", usedIn: "Alle projecten" },
    ],
  },
  {
    title: "Backend",
    subtitle: "De logica erachter",
    icon: Server,
    skills: [
      { name: "PHP", usedIn: "Kiosk" },
      { name: "Node.js / Express", usedIn: "SA Chat" },
      { name: "Socket.io", usedIn: "SA Chat" },
    ],
  },
  {
    title: "Database",
    subtitle: "Gegevens opslaan en beheren",
    icon: Database,
    skills: [
      { name: "MySQL", usedIn: "Kiosk" },
      { name: "PDO", usedIn: "Kiosk" },
      { name: "CRUD", usedIn: "Kiosk" },
    ],
  },
];

const softSkills = [
  { name: "Probleemoplossend", icon: Lightbulb },
  { name: "Teamplayer", icon: Users },
  { name: "Leergierig", icon: Sprout },
  { name: "Detailgericht", icon: ScanSearch },
];

export function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="skills-section"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "140px 40px",
        background: "#2a0a12",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ marginBottom: "56px" }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.7rem",
              color: "#d9b566",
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
              fontFamily: "'Playfair Display', serif",
              fontWeight: 600,
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "#faf3e7",
              margin: 0,
            }}
          >
            Skills
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              color: "#cdb4ac",
              lineHeight: 1.7,
              marginTop: "16px",
              maxWidth: "560px",
            }}
          >
            De technieken waarmee ik bouw, en in welk project je ze terugziet.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "24px",
          }}
        >
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12 }}
              style={{
                background: "rgba(74, 20, 35, 0.6)",
                border: "1px solid rgba(217, 181, 102, 0.2)",
                borderRadius: "24px",
                padding: "32px 28px 20px",
              }}
            >
              <group.icon size={28} color="#d9b566" strokeWidth={1.5} aria-hidden="true" />
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 600,
                  fontSize: "1.75rem",
                  lineHeight: 1.2,
                  color: "#faf3e7",
                  margin: "20px 0 6px",
                }}
              >
                {group.title}
              </h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: "#cdb4ac", margin: "0 0 20px" }}>
                {group.subtitle}
              </p>
              <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      gap: "12px",
                      padding: "14px 0",
                      borderTop: "1px solid rgba(217, 181, 102, 0.15)",
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    <span style={{ fontSize: "1rem", fontWeight: 600, color: "#faf3e7" }}>{skill.name}</span>
                    <span style={{ fontSize: "0.8rem", color: "#d9b566", whiteSpace: "nowrap" }}>{skill.usedIn}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{ marginTop: "48px" }}
        >
          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 600,
              fontSize: "1.5rem",
              color: "#faf3e7",
              margin: "0 0 20px",
            }}
          >
            Zo werk ik
          </h3>
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
              gap: "16px 24px",
            }}
          >
            {softSkills.map((skill) => (
              <li
                key={skill.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  color: "#faf3e7",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1rem",
                }}
              >
                <skill.icon size={20} color="#d9b566" strokeWidth={1.75} aria-hidden="true" />
                {skill.name}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
