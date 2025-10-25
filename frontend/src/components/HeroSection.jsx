import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import "./styles/HeroSection.css";

export default function HeroSection({ backgroundUrl }) {
  const cursorRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useTransform(mouseX, [0, window.innerWidth], [-50, 50]);
  const y = useTransform(mouseY, [0, window.innerHeight], [-50, 50]);

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  return (
    <section className="hero-section" onMouseMove={handleMouseMove}>
      {/* Video Background */}
      <video
        className="hero-video"
        src={backgroundUrl}
        autoPlay
        loop
        muted
      />

      {/* Glass Overlay */}
      <div className="hero-glass"></div>

      {/* Floating Cursor / Lens Effect */}
      <motion.div
        className="hero-cursor"
        style={{ x, y }}
        ref={cursorRef}
        animate={{ scale: [1, 1.3, 1], rotate: [0, 15, -15, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      />

      {/* Hero Content */}
      <div className="hero-content">
        <h1 className="hero-title">Explore Kerala with Navara</h1>
        <p className="hero-subtitle">Start Your Journey</p>
      </div>
    </section>
  );
}
