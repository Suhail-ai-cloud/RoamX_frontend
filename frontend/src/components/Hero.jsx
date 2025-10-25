// Hero.js
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const vantaRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    let vantaEffect;

    if (!vantaEffect && window.VANTA) {
      vantaEffect = window.VANTA.GLOBE({
        el: vantaRef.current,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: 0x0,        // main globe color
        color2: 0x00b050,  // secondary globe color (green theme)
        backgroundColor: 0xe0f7e9, // light green background
      });
    }

    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, []);

  return (
    <div
      ref={vantaRef}
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        style={{
          textAlign: "center",
          color: "#006400", // dark green text
          zIndex: 2,
          padding: "0 1rem",
        }}
      >
        <h1 style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>
          Explore & Book Amazing Travel Packages
        </h1>
        <p style={{ fontSize: "1.5rem", marginBottom: "2rem", maxWidth: "600px" }}>
          Find the best trips, connect with hosts, and create memories you'll never forget.
        </p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/packages")}
          style={{
            padding: "1rem 2rem",
            fontSize: "1.2rem",
            background: "#00b050", // green button
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Browse Packages
        </motion.button>
      </motion.div>
    </div>
  );
}
