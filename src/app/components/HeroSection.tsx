import { motion } from "motion/react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="hero-section"
      style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px",
        overflow: "hidden",
        background: "#2a0a12",
      }}
    >
      {/* Background Orbs */}
      <div style={{
        position: "absolute", top: "10%", left: "10%",
        width: "40vw", height: "40vw",
        background: "radial-gradient(circle, rgba(217, 181, 102,0.08) 0%, transparent 70%)",
        filter: "blur(60px)", pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute", bottom: "10%", right: "10%",
        width: "35vw", height: "35vw",
        background: "radial-gradient(circle, rgba(160, 40, 70,0.05) 0%, transparent 70%)",
        filter: "blur(60px)", pointerEvents: "none"
      }} />

      <div className="max-w-6xl mx-auto w-full text-center relative z-10">
        {/* Status badge */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6 }}
        >
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.75rem", color: "#d9b566",
            letterSpacing: "0.4em", textTransform: "uppercase",
            background: "rgba(217, 181, 102,0.05)",
            padding: "8px 24px", borderRadius: "100px",
            border: "1px solid rgba(217, 181, 102,0.15)",
            display: "inline-flex", alignItems: "center", gap: "8px",
            marginBottom: "40px"
          }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#d9b566", display: "inline-block", animation: "pulse 2s infinite" }} />
            Beschikbaar voor projecten
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 600,
            fontSize: "clamp(3.5rem, 10vw, 8rem)",
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            color: "#faf3e7",
            margin: "0 0 24px 0",
          }}
        >
          Sultan{" "}
          <span style={{
            background: "linear-gradient(135deg, #d9b566 0%, #f0d999 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>Avdi</span>
        </motion.h1>

        {/* Role */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
            color: "#cdb4ac",
            maxWidth: "600px",
            lineHeight: 1.6,
            margin: "0 auto 56px",
            fontWeight: 400,
          }}
        >
          Fullstack Developer in opleiding — gepassioneerd door moderne <span style={{ color: "#f3e6d3", fontWeight: 500 }}>webervaringen</span> en strakke interfaceontwerpen.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hero-actions"
          style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}
        >
          <button
            className="hero-button"
            onClick={() => {
              const el = document.getElementById("projects");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              padding: "16px 40px", borderRadius: "100px",
              background: "#d9b566", color: "#2a0a12",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700, fontSize: "1rem",
              border: "none", cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
              boxShadow: "0 20px 40px rgba(217, 181, 102, 0.2)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 30px 60px rgba(217, 181, 102, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 20px 40px rgba(217, 181, 102, 0.2)";
            }}
          >
            Bekijk mijn werk
          </button>
          <button
            className="hero-button"
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              padding: "16px 40px", borderRadius: "100px",
              background: "rgba(250, 243, 231, 0.04)", color: "#faf3e7",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600, fontSize: "1rem",
              border: "1px solid rgba(250, 243, 231, 0.12)", cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(250, 243, 231, 0.08)";
              e.currentTarget.style.borderColor = "rgba(250, 243, 231, 0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(250, 243, 231, 0.04)";
              e.currentTarget.style.borderColor = "rgba(250, 243, 231, 0.12)";
            }}
          >
            Neem contact op
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "12px",
          opacity: 0.4
        }}
      >
        <div style={{ width: "1px", height: "60px", background: "linear-gradient(to bottom, #d9b566, transparent)" }} />
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "#cdb4ac", textTransform: "uppercase", letterSpacing: "0.2em" }}>SCROLLEN</span>
      </motion.div>
    </section>
  );
}
