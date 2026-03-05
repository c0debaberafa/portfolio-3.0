"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "../theme/ThemeProvider";

const ParticlesBackground = () => {
  const { theme } = useTheme();
  const scriptLoadedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const loadParticles = () => {
      if (!window.particlesJS) return;

      const anyWindow = window as unknown as {
        pJSDom?: Array<{ pJS: { fn: { vendors: { destroypJS: () => void } } } }>;
      };

      const existing = anyWindow.pJSDom?.[0];
      if (existing) {
        existing.pJS.fn.vendors.destroypJS();
        anyWindow.pJSDom = [];
      }

      window.particlesJS.load(
        "particles",
        theme === "light" ? "/particles-light.json" : "/particles.json",
      );
    };

    if (scriptLoadedRef.current) {
      loadParticles();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js";
    script.onload = () => {
      scriptLoadedRef.current = true;
      loadParticles();
    };
    document.head.appendChild(script);

    return () => {
      const existingScript = document.querySelector(
        'script[src*="particles.js"]',
      );
      if (existingScript) existingScript.remove();
    };
  }, [theme]);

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
          backgroundColor: "var(--bg)",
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
          mixBlendMode: theme === "light" ? "multiply" : "lighten",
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
