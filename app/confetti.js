"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confetti() {
  const [size, setSize] = useState(null);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    if (
      complete ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const resize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [complete]);

  if (complete || !size) return null;

  return (
    <ReactConfetti
      {...size}
      recycle={false}
      onConfettiComplete={() => setComplete(true)}
      numberOfPieces={200}
      style={{ position: "fixed", pointerEvents: "none" }}
      aria-hidden="true"
    />
  );
}
