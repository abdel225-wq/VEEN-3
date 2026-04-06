"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

// Static elements - no continuous animation to prevent flickering
const elements = [...Array(6)].map((_, i) => ({
  id: i,
  x: 10 + (i * 15),
  y: 20 + (i * 10),
  size: 100 + (i * 30),
  color: i % 3 === 0 ? "rgba(15, 76, 129, 0.08)" : i % 3 === 1 ? "rgba(0, 167, 165, 0.08)" : "rgba(107, 193, 126, 0.08)",
}));

export function FloatingElements() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Don't render on mobile to prevent flickering
  if (!isMounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 hidden md:block" aria-hidden="true">
      {elements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute rounded-full blur-3xl"
          style={{
            width: element.size,
            height: element.size,
            background: element.color,
            left: `${element.x}%`,
            top: `${element.y}%`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: element.id * 0.1 }}
        />
      ))}
    </div>
  );
}
