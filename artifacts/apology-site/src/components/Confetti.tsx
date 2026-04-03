import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function Confetti() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string; rotation: number }>>([]);

  useEffect(() => {
    const colors = ["#ff7b89", "#f5d0c5", "#ffffff", "#4a2c2a"];
    const newParticles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: -20 - Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-3 h-3 rounded-sm"
          style={{ backgroundColor: p.color, left: p.x, top: p.y }}
          animate={{
            y: window.innerHeight + 100,
            x: p.x + (Math.random() - 0.5) * 200,
            rotate: p.rotation + 360,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            ease: "easeOut",
            times: [0, 0.8, 1],
          }}
        />
      ))}
    </div>
  );
}
