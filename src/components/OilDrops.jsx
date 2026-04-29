"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function OilDrops() {
  const [drops, setDrops] = useState([]);

  useEffect(() => {
    // Generate deterministic values on client to avoid hydration errors
    const generatedDrops = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: 12 + Math.random() * 18, // 12s to 30s for slow luxurious fall
      delay: Math.random() * 15,
      size: 10 + Math.random() * 25, // 10px to 35px
      opacity: 0.15 + Math.random() * 0.25 // Subtle 15-40% opacity
    }));
    setDrops(generatedDrops);
  }, []);

  if (drops.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {drops.map((drop) => (
        <motion.div
          key={drop.id}
          className="absolute"
          style={{
            left: drop.left,
            width: drop.size,
            height: drop.size * 1.5,
            top: -100,
            opacity: drop.opacity,
          }}
          initial={{ y: -100 }}
          animate={{ y: "120vh" }}
          transition={{
            duration: drop.duration,
            repeat: Infinity,
            delay: drop.delay,
            ease: "linear",
          }}
        >
          <svg viewBox="0 0 30 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
            <path d="M15 0C15 0 0 16 0 27C0 35.2843 6.71573 42 15 42C23.2843 42 30 35.2843 30 27C30 16 15 0 15 0Z" fill="url(#oil-gradient)" />
            <defs>
              <linearGradient id="oil-gradient" x1="15" y1="0" x2="15" y2="42" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F2B705" stopOpacity="0.4"/>
                <stop offset="1" stopColor="#D99B04" stopOpacity="0.9"/>
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
