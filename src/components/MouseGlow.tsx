"use client";

import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import { useGlow } from "./GlowContext";

export default function MouseGlow() {
  const { glowColor } = useGlow();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    // Skip mousemove listener on touch-only devices
    const mq = window.matchMedia("(hover: hover)");
    if (!mq.matches || reducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [reducedMotion]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 mouse-glow"
      style={{
        background: `radial-gradient(480px at var(--mouse-x, -999px) var(--mouse-y, -999px), rgba(${glowColor}, 0.08), transparent 80%)`,
      }}
    />
  );
}
