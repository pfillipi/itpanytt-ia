"use client";

import dynamic from "next/dynamic";
import { useState, useSyncExternalStore } from "react";

// Carrega a biblioteca só no cliente e em um chunk separado,
// fora do bundle inicial da página.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeResize(callback: () => void) {
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

export default function Confetti() {
  const [done, setDone] = useState(false);

  // No servidor (e na hidratação) usamos valores que não renderizam nada;
  // o React troca para os valores reais do navegador logo em seguida.
  const width = useSyncExternalStore(
    subscribeResize,
    () => window.innerWidth,
    () => 0,
  );
  const height = useSyncExternalStore(
    subscribeResize,
    () => window.innerHeight,
    () => 0,
  );
  // Respeita quem prefere menos animação (e economiza CPU nesses casos).
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => true,
  );

  if (done || reduceMotion || width === 0 || height === 0) return null;

  return (
    <ReactConfetti
      width={width}
      height={height}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setDone(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
