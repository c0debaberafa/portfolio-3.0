"use client";

import { useEffect } from "react";

const ParticlesBackground = () => {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js";
    script.onload = () => {
      if (window.particlesJS) {
        // Load particles in main background
        window.particlesJS.load("particles", "/particles.json");
      }
    };
    document.head.appendChild(script);

    return () => {
      const existingScript = document.querySelector(
        'script[src*="particles.js"]',
      );
      if (existingScript) existingScript.remove();
    };
  }, []);

  return (
    <>
      {/* Background Image */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 0,
          backgroundColor: "black",
        }}
      ></div>

      {/* Particles Layer */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 1,
          pointerEvents: "none",
          mixBlendMode: "lighten",
        }}
      >
        <div
          id="particles"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            opacity: 1,
          }}
        />
      </div>
    </>
  );
};

export default ParticlesBackground;
