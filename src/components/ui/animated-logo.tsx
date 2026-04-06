"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function AnimatedVideoLogo({ className = "" }: { className?: string }) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame(prev => (prev + 1) % 60);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const pulse = Math.sin(frame * 0.1) * 0.1 + 1;
  const rotate = Math.sin(frame * 0.05) * 2;

  return (
    <motion.div className={`relative flex items-center gap-3 ${className}`} whileHover={{ scale: 1.02 }}>
      <motion.div className="relative w-10 h-10 md:w-12 md:h-12" style={{ scale: pulse, rotate }}>
        <motion.div
          className="absolute inset-0 rounded-xl"
          style={{
            border: "2px solid transparent",
            background: `linear-gradient(${frame * 6}deg, #0F4C81, #00A7A5, #6BC17E, #0F4C81) border-box`,
            WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
        <div className="absolute inset-1 rounded-lg hero-gradient" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-bold text-white text-sm md:text-base">VM</span>
        </div>
        <motion.div
          className="absolute inset-0 rounded-xl blur-md opacity-50 hero-gradient"
          animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
      
      <div className="hidden sm:block">
        <motion.span className="text-xl md:text-2xl font-bold tracking-tight hero-gradient-text">
          VeenMediq
        </motion.span>
        <motion.div
          className="h-0.5 rounded-full mt-0.5"
          style={{
            background: "linear-gradient(90deg, #0F4C81, #00A7A5, #6BC17E)",
            backgroundSize: "200% 100%",
            backgroundPosition: `${frame * 2}% 0%`,
          }}
        />
      </div>
    </motion.div>
  );
}

export function AnimatedLogo({ size = "md", className = "" }: { size?: "sm" | "md" | "lg"; className?: string }) {
  const [glow, setGlow] = useState(0);
  
  const sizes = { sm: "w-8 h-8", md: "w-12 h-12", lg: "w-20 h-20" };
  const fonts = { sm: "text-xs", md: "text-sm", lg: "text-xl" };

  useEffect(() => {
    const interval = setInterval(() => setGlow(prev => (prev + 1) % 100), 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div className={`relative ${sizes[size]} ${className}`} whileHover={{ scale: 1.05 }}>
      <motion.div
        className="absolute inset-0 rounded-xl blur-lg"
        style={{ background: `linear-gradient(135deg, rgba(15, 76, 129, ${0.3 + Math.sin(glow * 0.1) * 0.2}) 0%, rgba(0, 167, 165, ${0.3 + Math.sin(glow * 0.1) * 0.2}) 100%)` }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.div className="relative w-full h-full rounded-xl overflow-hidden hero-gradient" whileHover={{ boxShadow: "0 0 30px rgba(0, 167, 165, 0.5)" }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`font-bold text-white ${fonts[size]}`}>VM</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
